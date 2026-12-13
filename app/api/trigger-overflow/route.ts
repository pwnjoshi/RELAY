import { NextResponse } from "next/server";
import { store } from "@/lib/store";
import { createDirectCall } from "@/lib/calle-client";
import { CallRecord, LanguageCode, ClinicLocation } from "@/lib/types";
import { telephonyRateLimiter, getClientIp } from "@/lib/rate-limiter";
import { getSessionUser } from "@/lib/auth";
import { syncCallToSupabase } from "@/lib/supabase";
import { checkIdempotency, recordIdempotency } from "@/lib/idempotency";
import { logger } from "@/lib/logger";
import fs from "fs";
import path from "path";

function getLocations() {
  const locPath = path.resolve(process.cwd(), "data/locations.json");
  return JSON.parse(fs.readFileSync(locPath, "utf-8"));
}

export async function POST(req: Request) {
  return NextResponse.json(
    {
      ok: false,
      comingSoon: true,
      error: "Coming Soon: Public test calls are currently disabled."
    },
    { status: 403 }
  );

  /* Live test-call dispatch temporarily disabled for Coming Soon pre-launch
  try {
    const user = await getSessionUser();
    const isUserLoggedIn = Boolean(user);
    const clientIp = getClientIp(req);
    const host = req.headers.get("host") || "";
    const isLocalhost =
      host.includes("localhost") ||
      host.includes("127.0.0.1") ||
      clientIp === "127.0.0.1" ||
      clientIp === "::1" ||
      clientIp === "localhost" ||
      process.env.NODE_ENV !== "production";
    const isAdmin = Boolean(
      user && (user.role === "owner" || user.role === "dept_admin" || user.role === "operator")
    );
    const isUnlimitedAdmin = isLocalhost || isAdmin;
    const rateLimitKey = `quota_${clientIp}`;

    // 1. Sliding Window Quota Check (2 calls/day shared counter, unlimited for admin on localhost)
    const rateCheck = await telephonyRateLimiter.checkAsync(
      rateLimitKey,
      isUserLoggedIn,
      15,
      isUnlimitedAdmin
    );
    if (!rateCheck.success) {
      return NextResponse.json(
        {
          ok: false,
          error: rateCheck.error,
          reason: rateCheck.reason,
          dailyLimit: rateCheck.dailyLimit,
          remainingDaily: rateCheck.remainingDaily,
          resetTime: rateCheck.resetTime,
          isLoggedIn: isUserLoggedIn,
          rateLimited: true
        },
        { status: 429 }
      );
    }

    // 2. Durable Idempotency Deduplication Check (In-Memory TTL + Supabase)
    const idempotencyKey = req.headers.get("idempotency-key") || req.headers.get("Idempotency-Key");
    if (idempotencyKey) {
      const cached = await checkIdempotency(idempotencyKey);
      if (cached.isCached && cached.responseJson) {
        return NextResponse.json(cached.responseJson, { status: cached.statusCode || 200 });
      }
    }

    const body = await req.json();
    const {
      phoneNumber,
      patientName,
      locationId,
      language = "en",
      customLocation,
      extraContext,
      goalId,
      ivrDtmfSequence,
      ivrPromptGuidance
    } = body;

    if (!phoneNumber) {
      return NextResponse.json({ ok: false, error: "phoneNumber is required" }, { status: 400 });
    }

    let location = customLocation;
    if (!location || !location.name) {
      const locations = getLocations();
      location = locations.find((l: ClinicLocation) => l.id === locationId) || locations[0];
    }
    const name = patientName || "Valued Caller";
    const localCallId = `call_${Date.now()}`;

    // 3. Dispatch live call to CALL-E REST API (Non-blocking sub-15ms handshake)
    const directRes = await createDirectCall({
      phoneNumber,
      patientName: name,
      location,
      callType: "inbound_overflow",
      language: language as LanguageCode,
      extraContext,
      goalId,
      ivrDtmfSequence,
      ivrPromptGuidance
    });

    if (!directRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: directRes.error || "Failed to dispatch call to CALL-E telephony engine.",
          details: directRes.details
        },
        { status: directRes.status || 500 }
      );
    }

    const runId = directRes.result?.run_id || directRes.result?.id || localCallId;

    // 4. Record new call in in-memory store
    const initialCall: CallRecord = {
      id: localCallId,
      runId,
      phoneNumber,
      patientName: name,
      locationId: location.id,
      departmentId: "dept_general",
      callType: "inbound_overflow",
      status: "queued",
      recoveredRevenue: 0,
      language: language as LanguageCode,
      createdAt: new Date().toISOString(),
      goalId,
      ivrDtmfSequence,
      ivrPromptGuidance,
      structuredOutcome: {
        call_id: localCallId,
        location_id: location.id,
        department_id: "dept_general",
        call_type: "inbound_overflow",
        caller_verified: true,
        outcome: "booked",
        appointment: { booked: false, datetime: null, service_type: null },
        callback: { requested: false, priority: null, reason: null },
        opt_out: false,
        sentiment: "neutral",
        language,
        notes: extraContext || "Inbound call overflow intercepted by Relay Voice Agent."
      }
    };

    store.addCall(initialCall);
    syncCallToSupabase(initialCall);

    const responsePayload = {
      ok: true,
      callId: localCallId,
      runId,
      status: "queued",
      patientName: name,
      phoneNumber,
      message: `Call dispatched to ${phoneNumber} with ${language.toUpperCase()} voice model.`,
      dispatched_at: new Date().toISOString()
    };

    // 5. Cache response in TTL in-memory store + durable Supabase table
    if (idempotencyKey) {
      await recordIdempotency(idempotencyKey, responsePayload, 200);
    }

    return NextResponse.json(responsePayload);
  } catch (err: unknown) {
    const errMsg = err instanceof Error ? err.message : String(err);
    logger.error("[trigger-overflow] Error:", err);
    return NextResponse.json({ ok: false, error: errMsg }, { status: 500 });
  }
  */
}
