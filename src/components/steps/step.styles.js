import { styled } from "@mui/material/styles";
import { Grid } from "@mui/material";

export const FormContainer = styled(Grid)(() => ({
  maxWidth: "100%",
  justifyContent: "center",
}));

export const ResponsiveGridItem = styled(Grid)(() => ({
  "@media (min-width: 700px)": {
    maxWidth: "48%",
    flexBasis: "48%",
    width: "48%",
  },
  "@media (max-width: 699px)": {
    maxWidth: "100%",
    flexBasis: "100%",
    width: "100%",
  },
}));
