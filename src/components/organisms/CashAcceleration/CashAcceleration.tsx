import { Component } from "react";
import { FiInfo } from "react-icons/fi";

import Typography from "../../atoms/Typography/Typography";
import Tabs from "../../molecules/Tabs/Tabs";
import TableHeader from "../../molecules/TableHeader/TableHeader";
import TableRow from "../../molecules/TableRow/TableRow";
import LoadingSkeleton from "../../molecules/LoadingSkeleton/LoadingSkeleton";
import EmptyState from "../../molecules/EmptyState/EmptyState";
import ErrorState from "../../molecules/ErrorState/ErrorState";

import CashAccelerationService from "../../../services/cashAccelerationService";

import type {
  Contract,
  CashKick,
} from "../../../types/cashAcceleration.types";

import styles from "./CashAcceleration.module.css";

interface State {
  activeTab: "contracts" | "cashKicks";
  contracts: Contract[];
  cashKicks: CashKick[];
  loading: boolean;
  error: string;
}

export default class CashAcceleration extends Component<object, State> {
  state: State = {
    activeTab: "contracts",
    contracts: [],
    cashKicks: [],
    loading: true,
    error: "",
  };

  async componentDidMount() {
    try {
      const contracts =
        await CashAccelerationService.getContracts();

      const cashKicks =
        await CashAccelerationService.getCashKicks();

      this.setState({
        contracts,
        cashKicks,
        loading: false,
      });
    } catch {
      this.setState({
        error: "Failed to load data",
        loading: false,
      });
    }
  }

  render() {
    const {
      activeTab,
      contracts,
      cashKicks,
      loading,
      error,
    } = this.state;

    const contractColumns = [
      "Name",
      "Type",
      "Per payment",
      "Term Length",
      "Payment Amount",
    ];

    const cashKickColumns = [
      "Name",
      "Status",
      "Maturity",
      "Total Received",
      "Total Financed",
    ];

    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.titleContainer}>
            <Typography variant="title">
              Cash Acceleration
            </Typography>

            <FiInfo className={styles.infoIcon} />
          </div>

          <Tabs
            activeTab={activeTab}
            onTabChange={(tab) =>
              this.setState({ activeTab: tab })
            }
          />

          {loading && <LoadingSkeleton />}

          {!loading && error && (
            <ErrorState message={error} />
          )}

          {!loading &&
            !error &&
            activeTab === "contracts" && (
              <>
                {contracts.length === 0 ? (
                  <EmptyState message="No Contracts Found" />
                ) : (
                  <div className={styles.table}>
                    <TableHeader
                      columns={contractColumns}
                    />

                    {contracts.map((contract) => (
                      <TableRow
                        key={contract.id}
                        values={[
                          contract.name,
                          contract.type,
                          contract.perPayment,
                          {
                            primary:
                              contract.termLength,
                            secondary: contract.fee,
                          },
                          {
                            primary:
                              contract.paymentAmount,
                            secondary:
                              contract.financedAmount,
                          },
                        ]}
                      />
                    ))}
                  </div>
                )}
              </>
            )}

          {!loading &&
            !error &&
            activeTab === "cashKicks" && (
              <>
                {cashKicks.length === 0 ? (
                  <EmptyState message="No Cash Kicks Found" />
                ) : (
                  <div className={styles.table}>
                    <TableHeader
                      columns={cashKickColumns}
                    />

                    {cashKicks.map((cashKick) => (
                      <TableRow
                        key={cashKick.id}
                        showBadge
                        values={[
                          cashKick.name,
                          cashKick.status,
                          cashKick.maturity,
                          cashKick.totalReceived,
                          cashKick.totalFinanced,
                        ]}
                      />
                    ))}
                  </div>
                )}
              </>
            )}
        </div>
      </div>
    );
  }
}