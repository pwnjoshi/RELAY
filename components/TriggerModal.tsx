"use client";

import { ClinicLocation, RecallPatient } from "@/lib/types";

interface TriggerModalProps {
  isOpen: boolean;
  locations: ClinicLocation[];
  recallList: RecallPatient[];
  onClose: () => void;
  onCallLaunched?: () => void;
}

// Live call testing modal removed for Coming Soon pre-launch.
export function TriggerModal(_props: TriggerModalProps) {
  return null;
}
