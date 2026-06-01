import IconAvailable from "./icons/IconAvailable.vue";
import IconDriving from "./icons/IconDriving.vue";
import IconRest from "./icons/IconRest.vue";
import IconUnknown from "./icons/IconUnknown.vue";
import IconWork from "./icons/IconWork.vue";

import IconArrowLeft from "./icons/IconArrowLeft.vue";
import IconArrowRight from "./icons/IconArrowRight.vue";
import IconSwitcher from "./icons/IconSwitcher.vue";
import IconChevronLeft from "./icons/IconChevronLeft.vue";
import IconChevronRight from "./icons/IconChevronRight.vue";
import IconChevronUp from "./icons/IconChevronUp.vue";
import IconChevronDown from "./icons/IconChevronDown.vue";
import IconChevronDoubleLeft from "./icons/IconChevronDoubleLeft.vue";
import IconChevronDoubleRight from "./icons/IconChevronDoubleRight.vue";
import IconHelpFilled from "./icons/IconHelpFilled.vue";
import IconHelp from "./icons/IconHelp.vue";
import IconSuccess from "./icons/IconSuccess.vue";
import IconInfo from "./icons/IconInfo.vue";
import IconWarning from "./icons/IconWarning.vue";
import IconError from "./icons/IconError.vue";
import IconSearch from "./icons/IconSearch.vue";
import IconCalendar from "./icons/IconCalendar.vue";
import IconFilter from "./icons/IconFilter.vue";
import IconExport from "./icons/IconExport.vue";
import IconOptional from "./icons/IconOptional.vue";
import IconTime from "./icons/IconTime.vue";
import IconMinus from "./icons/IconMinus.vue";
import IconPlus from "./icons/IconPlus.vue";
import IconSorting from "./icons/IconSorting.vue";
import IconClose from "./icons/IconClose.vue";
import IconPlusFilled from "./icons/IconPlusFilled.vue";
import IconLogout from "./icons/IconLogout.vue";
import IconCheck from "./icons/IconCheck.vue";
import IconSend from "./icons/IconSend.vue";
import IconOpen from "./icons/IconOpen.vue";
import IconCompany from "./icons/IconCompany.vue";
import IconPackage from "./icons/IconPackage.vue";
import IconSettings from "./icons/IconSettings.vue";
import IconMap from "./icons/IconMap.vue";
import IconUsers from "./icons/IconUsers.vue";
import IconUser from "./icons/IconUser.vue";
import IconLocation from "./icons/IconLocation.vue";
import IconBell from "./icons/IconBell.vue";
import IconTruck from "./icons/IconTruck.vue";
import IconParked from "./icons/IconParked.vue";
import IconCar from "./icons/IconCar.vue";
import IconTrip from "./icons/IconTrip.vue";
import IconPartner from "./icons/IconPartner.vue";
import IconDevices from "./icons/IconDevices.vue";
import IconInsight from "./icons/IconInsight.vue";
import IconHome from "./icons/IconHome.vue";
import IconPlaceholder from "./icons/IconPlaceholder.vue";

export const iconMap = {
  // Status
  available: IconAvailable,
  driving: IconDriving,
  rest: IconRest,
  unknown: IconUnknown,
  work: IconWork,

  // Arrows
  "arrow-left": IconArrowLeft,
  "arrow-right": IconArrowRight,
  "chevron-left": IconChevronLeft,
  "chevron-right": IconChevronRight,
  "chevron-up": IconChevronUp,
  "chevron-down": IconChevronDown,
  "chevron-double-left": IconChevronDoubleLeft,
  "chevron-double-right": IconChevronDoubleRight,
  switcher: IconSwitcher,

  // Alerts
  "help-filled": IconHelpFilled,
  help: IconHelp,
  success: IconSuccess,
  info: IconInfo,
  warning: IconWarning,
  error: IconError,

  // System
  search: IconSearch,
  calendar: IconCalendar,
  filter: IconFilter,
  export: IconExport,
  optional: IconOptional,
  time: IconTime,
  minus: IconMinus,
  plus: IconPlus,
  sorting: IconSorting,
  close: IconClose,
  "plus-filled": IconPlusFilled,
  logout: IconLogout,
  check: IconCheck,
  send: IconSend,
  open: IconOpen,
  company: IconCompany,
  package: IconPackage,
  settings: IconSettings,
  map: IconMap,
  users: IconUsers,
  user: IconUser,
  location: IconLocation,
  bell: IconBell,
  truck: IconTruck,
  parked: IconParked,
  car: IconCar,
  trip: IconTrip,
  partner: IconPartner,
  devices: IconDevices,
  insight: IconInsight,
  home: IconHome,
  placeholder: IconPlaceholder,
} as const;

export type IconName = keyof typeof iconMap;

export const iconCategories: Record<string, IconName[]> = {
  Status: ["available", "driving", "rest", "unknown", "work"],
  Arrows: [
    "arrow-left",
    "arrow-right",
    "chevron-left",
    "chevron-right",
    "chevron-up",
    "chevron-down",
    "chevron-double-left",
    "chevron-double-right",
    "switcher",
  ],
  Alerts: ["help", "help-filled", "success", "info", "warning", "error"],
  System: [
    "close",
    "search",
    "check",
    "plus",
    "plus-filled",
    "minus",
    "sorting",
    "filter",
    "optional",
    "settings",
    "export",
    "logout",
    "open",
    "send",
    "calendar",
    "time",
    "home",
    "user",
    "users",
    "company",
    "partner",
    "bell",
    "map",
    "location",
    "trip",
    "insight",
    "parked",
    "car",
    "truck",
    "devices",
    "package",
    "placeholder",
  ],
};

export const allIconNames: IconName[] = Object.keys(iconMap) as IconName[];
