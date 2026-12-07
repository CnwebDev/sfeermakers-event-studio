import { useEffect } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { MultiStepForm } from "./MultiStepForm";
import { ConfettiBurstLayer, useConfettiBurst } from "./ConfettiBurst";

export type RequestPreset = Parameters<typeof MultiStepForm>[0]["preset"];

/**
 * Centrale aanvraag-modal: toont de korte actaanvraag of de vijfstappenwizard
 * (MultiStepForm) als overlay. De inhoud blijft gemount (forceMount) zodat
 * ingevulde waarden bewaard blijven als de bezoeker de modal sluit en heropent.
 * Radix laat bij forceMount in modale modus de pagina aria-hidden achter, dus
 * we gebruiken modal={false} met een eigen overlay en scroll-lock.
 */
export function RequestModal({
  open,
  onOpenChange,
  preset,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  preset: RequestPreset;
}) {
  const { burst, fire } = useConfettiBurst();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Elke keer dat het formulier opent: dezelfde confetti-inworp als de ballon-CTA.
  useEffect(() => {
    if (open) fire();
  }, [open, fire]);

  return (
    <>
      <ConfettiBurstLayer burst={burst} />
      <DialogPrimitive.Root open={open} onOpenChange={onOpenChange} modal={false}>
        <DialogPrimitive.Portal forceMount>
        {open && (
          <div
            aria-hidden="true"
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 z-[55] bg-night/75 animate-in fade-in-0"
          />
        )}
        <DialogPrimitive.Content
          forceMount
          onInteractOutside={(e) => e.preventDefault()}
          className="fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-card p-5 pt-14 shadow-card data-[state=closed]:hidden data-[state=open]:animate-in data-[state=open]:fade-in-0 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:max-h-[92dvh] sm:w-[calc(100%-2rem)] sm:max-w-3xl sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-[2rem] sm:p-10"
        >
          <DialogPrimitive.Title className="sr-only">
            Vrijblijvend entertainment aanvragen
          </DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">
            Vul je wensen in; we nemen persoonlijk contact met je op.
          </DialogPrimitive.Description>
          <MultiStepForm preset={preset} variant="modal" />
          <DialogPrimitive.Close className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-muted text-primary transition-colors hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-violet">
            <X className="h-5 w-5" />
            <span className="sr-only">Sluiten</span>
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </>
  );
}
