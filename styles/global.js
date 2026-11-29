import { StyleSheet } from "react-native";
import theme from "./theme";

const globalStyles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.background,
    padding: theme.spacing.small,
  },
  scrollContainer: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  scrollContent: {
    paddingBottom: 20,
  },
  colors: {
    primary: "#0F172A",
  },
  appContainer: {
    backgroundColor: theme.colors.background,
    paddingLeft: theme.spacing.large,
    paddingRight: theme.spacing.large,
    paddingTop: theme.spacing.medium,
    paddingBottom: theme.spacing.large,
    flex: 1,
  },
  text: {
    color: theme.colors.text,
    fontSize: 30,
  },

  title: {
    color: theme.colors.text,
    fontSize: theme.fontSizes.large,
    fontWeight: "bold",
  },
});

export default globalStyles;
