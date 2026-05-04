import IconAvailable from "./icons/IconAvailable.vue";
import IconDriving from "./icons/IconDriving.vue";
import IconRest from "./icons/IconRest.vue";
import IconUnknown from "./icons/IconUnknown.vue";
import IconWork from "./icons/IconWork.vue";

import IconArrowLeft from "./icons/IconArrowLeft.vue";
import IconArrowRight from "./icons/IconArrowRight.vue";
import IconArrowUp from "./icons/IconArrowUp.vue";
import IconArrowDown from "./icons/IconArrowDown.vue";
import IconChevronLeft from "./icons/IconChevronLeft.vue";
import IconChevronRight from "./icons/IconChevronRight.vue";
import IconChevronUp from "./icons/IconChevronUp.vue";
import IconChevronDown from "./icons/IconChevronDown.vue";
import IconChevronsLeft from "./icons/IconChevronsLeft.vue";
import IconChevronsRight from "./icons/IconChevronsRight.vue";
import IconCaretUp from "./icons/IconCaretUp.vue";
import IconCaretDown from "./icons/IconCaretDown.vue";

import IconHelpCircle from "./icons/IconHelpCircle.vue";
import IconCheckCircle from "./icons/IconCheckCircle.vue";
import IconInfoCircle from "./icons/IconInfoCircle.vue";
import IconWarningTriangle from "./icons/IconWarningTriangle.vue";
import IconDot from "./icons/IconDot.vue";

import IconMenu from "./icons/IconMenu.vue";
import IconSearch from "./icons/IconSearch.vue";
import IconCalendar from "./icons/IconCalendar.vue";
import IconFilter from "./icons/IconFilter.vue";
import IconDownload from "./icons/IconDownload.vue";
import IconMoreVertical from "./icons/IconMoreVertical.vue";
import IconClock from "./icons/IconClock.vue";
import IconMinus from "./icons/IconMinus.vue";
import IconPlus from "./icons/IconPlus.vue";
import IconSort from "./icons/IconSort.vue";
import IconClose from "./icons/IconClose.vue";
import IconPlusCircle from "./icons/IconPlusCircle.vue";
import IconLogout from "./icons/IconLogout.vue";
import IconCheck from "./icons/IconCheck.vue";
import IconSend from "./icons/IconSend.vue";
import IconExternalLink from "./icons/IconExternalLink.vue";
import IconCheckBadge from "./icons/IconCheckBadge.vue";
import IconBook from "./icons/IconBook.vue";
import IconHome from "./icons/IconHome.vue";
import IconImage from "./icons/IconImage.vue";
import IconCamera from "./icons/IconCamera.vue";
import IconSettings from "./icons/IconSettings.vue";
import IconPackage from "./icons/IconPackage.vue";
import IconUsers from "./icons/IconUsers.vue";
import IconMapPin from "./icons/IconMapPin.vue";
import IconBell from "./icons/IconBell.vue";
import IconScatter from "./icons/IconScatter.vue";
import IconLayout from "./icons/IconLayout.vue";
import IconGrid from "./icons/IconGrid.vue";
import IconTruck from "./icons/IconTruck.vue";
import IconExpand from "./icons/IconExpand.vue";
import IconParking from "./icons/IconParking.vue";
import IconLock from "./icons/IconLock.vue";
import IconEye from "./icons/IconEye.vue";
import IconClipboard from "./icons/IconClipboard.vue";
import IconVideo from "./icons/IconVideo.vue";
import IconAlignCenter from "./icons/IconAlignCenter.vue";
import IconCar from "./icons/IconCar.vue";
import IconRoute from "./icons/IconRoute.vue";
import IconTools from "./icons/IconTools.vue";
import IconMerge from "./icons/IconMerge.vue";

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
  "arrow-up": IconArrowUp,
  "arrow-down": IconArrowDown,
  "chevron-left": IconChevronLeft,
  "chevron-right": IconChevronRight,
  "chevron-up": IconChevronUp,
  "chevron-down": IconChevronDown,
  "chevrons-left": IconChevronsLeft,
  "chevrons-right": IconChevronsRight,
  "caret-up": IconCaretUp,
  "caret-down": IconCaretDown,

  // Alerts
  "help-circle": IconHelpCircle,
  "check-circle": IconCheckCircle,
  "info-circle": IconInfoCircle,
  "warning-triangle": IconWarningTriangle,
  dot: IconDot,

  // System
  menu: IconMenu,
  search: IconSearch,
  calendar: IconCalendar,
  filter: IconFilter,
  download: IconDownload,
  "more-vertical": IconMoreVertical,
  clock: IconClock,
  minus: IconMinus,
  plus: IconPlus,
  sort: IconSort,
  close: IconClose,
  "plus-circle": IconPlusCircle,
  logout: IconLogout,
  check: IconCheck,
  send: IconSend,
  "external-link": IconExternalLink,
  "check-badge": IconCheckBadge,
  book: IconBook,
  home: IconHome,
  image: IconImage,
  camera: IconCamera,
  settings: IconSettings,
  package: IconPackage,
  users: IconUsers,
  "map-pin": IconMapPin,
  bell: IconBell,
  scatter: IconScatter,
  layout: IconLayout,
  grid: IconGrid,
  truck: IconTruck,
  expand: IconExpand,
  parking: IconParking,
  lock: IconLock,
  eye: IconEye,
  clipboard: IconClipboard,
  video: IconVideo,
  "align-center": IconAlignCenter,
  car: IconCar,
  route: IconRoute,
  tools: IconTools,
  merge: IconMerge,
} as const;

export type IconName = keyof typeof iconMap;

export const iconCategories: Record<string, IconName[]> = {
  Status: ["available", "driving", "rest", "unknown", "work"],
  Arrows: [
    "arrow-left",
    "arrow-right",
    "arrow-up",
    "arrow-down",
    "chevron-left",
    "chevron-right",
    "chevron-up",
    "chevron-down",
    "chevrons-left",
    "chevrons-right",
    "caret-up",
    "caret-down",
  ],
  Alerts: ["help-circle", "check-circle", "info-circle", "warning-triangle", "dot"],
  System: [
    "menu",
    "search",
    "calendar",
    "filter",
    "download",
    "more-vertical",
    "clock",
    "minus",
    "plus",
    "sort",
    "close",
    "plus-circle",
    "logout",
    "check",
    "send",
    "external-link",
    "check-badge",
    "book",
    "home",
    "image",
    "camera",
    "settings",
    "package",
    "users",
    "map-pin",
    "bell",
    "scatter",
    "layout",
    "grid",
    "truck",
    "expand",
    "parking",
    "lock",
    "eye",
    "clipboard",
    "video",
    "align-center",
    "car",
    "route",
    "tools",
    "merge",
  ],
};

export const allIconNames: IconName[] = Object.keys(iconMap) as IconName[];
