import { Component, type ReactNode } from "react";
import styles from "./Typography.module.css";

interface Props{
    children: ReactNode;
    variant?: "title"  | "header" | "body" | "caption";
}

export default class Typography extends Component<Props> {
    render(){
        const {children,variant="body"} = this.props;
        return <div className={styles[variant]}>{children}</div>
    }
}