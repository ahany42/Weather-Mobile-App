import { StyleSheet } from "react-native";
import theme from "./theme";

const globalStyles = StyleSheet.create({
  container: {
    backgroundColor:theme.colors.background,
    marginBottom: theme.spacing.medium,
    padding: theme.spacing.small,
  },
  scrollContainer: {
    marginBottom:150,
    backgroundColor: theme.colors.background,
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
    color: "#",
    fontSize: 30,
  },

  title: {
    color: theme.colors.text,
    fontSize: theme.fontSizes.large,
    fontWeight: "bold",
  },
});

export default globalStyles;
