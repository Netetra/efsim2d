import { Dialog, Portal } from "@chakra-ui/react";
import type { ReactNode } from "react";

export interface Props {
  title?: string;
  open: boolean;
  children: ReactNode;
}

export function Modal({ title, open, children }: Props) {
  return (
    <Dialog.Root
      placement="center"
      motionPreset="slide-in-bottom"
      closeOnInteractOutside={false}
      open={open}
    >
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>{title}</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>{children}</Dialog.Body>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
