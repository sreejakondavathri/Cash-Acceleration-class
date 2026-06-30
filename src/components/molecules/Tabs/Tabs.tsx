import { Component } from "react";
import TabButton from "../../atoms/TabButton/TabButton";
import styles from "./Tabs.module.css";

interface Props {
  activeTab: "contracts" | "cashKicks";
  onTabChange: (tab: "contracts" | "cashKicks") => void;
}

export default class Tabs extends Component<Props> {
  render() {
    const { activeTab, onTabChange } = this.props;

    return (
      <div className={styles.tabsContainer}>
        <TabButton
          label="My Contracts"
          active={activeTab === "contracts"}
          onClick={() => onTabChange("contracts")}
        />

        <TabButton
          label="My Cash Kicks"
          active={activeTab === "cashKicks"}
          onClick={() => onTabChange("cashKicks")}
        />
      </div>
    );
  }
}