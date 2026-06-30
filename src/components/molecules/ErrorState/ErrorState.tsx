import { Component } from "react";
import Typography from "../../atoms/Typography/Typography";
import styles from "./ErrorState.module.css";

interface Props {
  message: string;
}

export default class ErrorState extends Component<Props> {
  render() {
    return (
      <div className={styles.container}>
        <Typography>{this.props.message}</Typography>
      </div>
    );
  }
}