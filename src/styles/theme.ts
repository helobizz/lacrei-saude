
export const theme = {
  colors: {
    background: {
      default: "#FFFFFF",
      subtle: "#F0F0F0",
      disabled: "#CFCFCF",
      accent: "#018762",
      accentHover: "#007756",
      accentPressed: "#014C37",
      success: "#DFF2ED",
      successHover: "#B2DFD0",
      error: "#BC1C1C",
      warning: "#FDF4E6",
      info: "#EBF2F9",
    },

    text: {
      heading: "#131313",
      body: "#2D2D2D",
      invert: "#FFFFFF",
      accent: "#018762",
      hover: "#007756",
      pressed: "#014C37",
      disabled: "#515151",
      error: "#BC1C1C",
      warning: "#B95113",
      success: "#298A46",
      info: "#28588A",
    },

    border: {
      default: "#131313",
      subtle: "#2D2D2D",
      disabled: "#CFCFCF",
      accent: "#018762",
      hover: "#29A480",
      pressed: "#014C37",
      divider: "#B2DFD0",
      focus: "#28588A",
    },
  },

  typography: {
    fontFamily: "'Nunito', sans-serif",
  },
} as const;
