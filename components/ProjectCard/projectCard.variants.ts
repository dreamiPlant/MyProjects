export const projectCardVariants = {
    bluePixel: {
        fontWeight: "font-semibold",
        textColor: "text-hotBlue",
        borderColor: "border-hotBlue",
        bgColor: "bg-hotBlue",
        titlefont: "font-pixel",
        rounded: "none",
        paddingX: "px-2",
    },
    visual: {
        fontWeight: "font-normal",
        textColor: "text-springGreen",
        borderColor: "border-springGreen",
        bgColor: "bg-springGreen",
        titlefont: "font-estrella",
        rounded: "rounded-2xl",
        paddingX: "px-4",
    },

    yellow: {
        fontWeight: "font-normal",
        textColor: "text-perfectPink",
        borderColor: "border-perfectPink",
        bgColor: "bg-perfectPink",
        titlefont: "font-estrella",
        rounded: "rounded-2xl",
        paddingX: "px-4",
    }
} as const;

export type ProjectCardVariant =
    keyof typeof projectCardVariants;
    //Single source truth > die Wariante wird nur hier definiert 
    //Typ des objects ("projectCardVariants") wird ermittelt 
    // dann wird der Key definiert / erkannt -> "bluePixel" | "visual"
    // wenn eine neue Variante gebaut wird, muss das nur hier passieren und mit exportiert werden 