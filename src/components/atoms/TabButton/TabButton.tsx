import {Component} from "react";
import styles from "./TabButton.module.css";

interface Props {
  label: string;
  active: boolean;
  onClick: () => void;
}

export default class TabButton extends Component<Props> {
  render() {
    const {label, active, onClick} = this.props;

    return (
      <button
        className={`${styles.tab} ${active ? styles.active : ""}`}
        onClick={onClick}
      >
        {label}
      </button>
    );
  }
}