import { Component } from "react";
import Typography from "../../atoms/Typography/Typography";
import styles from "./TableHeader.module.css";

interface Props {
  columns: string[];
}

export default class TableHeader extends Component<Props> {
  render() {
    return (
      <div className={styles.header}>
        {this.props.columns.map((column) => (
          <Typography key={column} variant="header">
            {column}
          </Typography>
        ))}
      </div>
    );
  }
}