import { jsx } from "nano-jsx";

interface AppProps {
  name: string;
}
export const App = (props: AppProps) => (
  jsx`
  <h1>Hello ${props.name}!</h1>
  `
)