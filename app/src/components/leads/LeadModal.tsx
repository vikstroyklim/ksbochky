import Modal from "@/components/ui/Modal";
import LeadForm from "@/components/leads/LeadForm";
import type { LeadPayload, LeadType } from "@/stores/leads";

export default function LeadModal({
  open,
  onClose,
  type,
  modelSlug,
  options,
}: {
  open: boolean;
  onClose: () => void;
  type: LeadType;
  modelSlug?: string;
  options?: LeadPayload["options"];
}) {
  return (
    <Modal open={open} onClose={onClose}>
      <LeadForm type={type} modelSlug={modelSlug} options={options} onSuccess={onClose} />
    </Modal>
  );
}

