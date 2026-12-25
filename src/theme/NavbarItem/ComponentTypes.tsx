import { FrameworkPicker } from "@site/src/features/framework-picker/components/framework-picker";
import ComponentTypes from "@theme-original/NavbarItem/ComponentTypes";

function FrameworkPickerNavbarItem({ mobile }: { mobile?: boolean }) {
  return mobile ? null : <FrameworkPicker />;
}

export default {
  ...ComponentTypes,
  "custom-frameworkPicker": FrameworkPickerNavbarItem,
};
