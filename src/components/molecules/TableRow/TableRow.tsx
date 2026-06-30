import { Component } from "react";
import Typography from "../../atoms/Typography/Typography";
import Badge from "../../atoms/Badge/Badge";
import styles from "./TableRow.module.css";

type CellValue =
  | string
  | {
      primary: string;
      secondary: string;
    };

interface Props {
  values: CellValue[];
  showBadge?: boolean;
}

export default class TableRow extends Component<Props> {
  render() {
    const { values, showBadge } = this.props;

    return (
      <div className={styles.row}>
        {values.map((value, index) => (
          <div key={index}>
            {showBadge && index === 1 ? (
              <Badge label={value as string} />
            ) : typeof value === "object" ? (
              <div className={styles.multiLineCell}>
                <Typography variant="body">
                  {value.primary}
                </Typography>

                <Typography variant="caption">
                  {value.secondary}
                </Typography>
              </div>
            ) : (
              <Typography variant="body">
                {value}
              </Typography>
            )}
          </div>
        ))}
      </div>
    );
  }
}