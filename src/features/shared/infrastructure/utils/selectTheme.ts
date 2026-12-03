import type { Theme } from "react-select";

export const brandSelectTheme = (theme: Theme): Theme => ({
    ...theme,
    borderRadius: 8,
    colors: {
        ...theme.colors,
        primary: "#23a385",
        primary75: "#5cbfa6",
        primary50: "#bfe8dc",
        primary25: "#e3f5ef",
        neutral0: "#ffffff",
        neutral5: "#eef1f1",
        neutral10: "#e3f5ef",
        neutral20: "#e3e8e8",
        neutral30: "#d0d8d8",
        neutral40: "#95a1a0",
        neutral50: "#95a1a0",
        neutral60: "#5f6c6b",
        neutral80: "#2f3b3a",
        neutral90: "#2f3b3a",
    },
});
