 import React from "react";
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";

// --- Define Styles ---
const styles = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    fontSize: 11,
    paddingTop: 30,
    paddingLeft: 40,
    paddingRight: 40,
    paddingBottom: 50,
  },
  header: {
    textAlign: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333",
  },
  slogan: {
    fontSize: 10,
    fontStyle: "italic",
    color: "#777",
    marginBottom: 15,
  },
  // --- NEW STYLES FOR HEADER LINES ---
  accountName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111",
    marginBottom: 4,
  },
  reportType: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#555",
    marginBottom: 2,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  timePeriod: {
    fontSize: 12,
    color: "#666",
    marginBottom: 8,
  },
  // --- END NEW STYLES ---
  generatedAt: {
    fontSize: 9,
    color: "#888",
    marginTop: 2,
    marginBottom: 15,
  },
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    paddingBottom: 3,
  },
  summaryGrid: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  summaryBox: {
    width: "30%",
    border: "1px solid #eee",
    padding: 10,
    borderRadius: 5,
  },
  summaryLabel: {
    fontSize: 10,
    color: "#777",
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: "bold",
  },
  table: {
    display: "table",
    width: "auto",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#eee",
  },
  tableRow: {
    margin: "auto",
    flexDirection: "row",
  },
  tableHeader: {
    backgroundColor: "#f4f4f4",
    fontWeight: "bold",
  },
  tableCol: {
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#eee",
    padding: 5,
  },
  tableCell: {
    margin: "auto",
    marginTop: 5,
    fontSize: 10,
  },
  colDate: { width: "20%" },
  colDesc: { width: "35%" },
  colCat: { width: "20%" },
  colAmount: { width: "25%" },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: "center",
    color: "grey",
    fontSize: 9,
  },
});

// --- Main Report Component ---
export const FullReport = ({
  account,
  transactions,
  summary,
  reportTypeLabel, // Received from API
  timePeriodLabel, // Received from API
  generatedAt,
  slogan,
}) => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* 1. Header (Updated Layout) */}
      <View style={styles.header}>
        <Text style={styles.title}>finorgenize</Text>
        <Text style={styles.slogan}>{slogan}</Text>
        
        {/* Line 1: Account Name */}
        <Text style={styles.accountName}>{account.name}</Text>
        
        {/* Line 2: Report Type (e.g. EXPENSE REPORT) */}
        <Text style={styles.reportType}>{reportTypeLabel}</Text>
        
        {/* Line 3: Time Period (e.g. Last 7 Days) */}
        <Text style={styles.timePeriod}>{timePeriodLabel}</Text>
        
        {/* Account Holder Info */}
        <Text style={{ fontSize: 10, color: "#666" }}>
          Account Holder: {account.holderName}
        </Text>
        
        <Text style={styles.generatedAt}>Generated: {generatedAt}</Text>
      </View>

      {/* 2. Summary Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account Summary</Text>
        <View style={styles.summaryGrid}>
          <View style={styles.summaryBox}>
            <Text style={styles.summaryLabel}>Current Balance</Text>
            <Text
              style={[
                styles.summaryValue,
                { color: summary.currentBalance >= 0 ? "green" : "red" },
              ]}
            >
              ${summary.currentBalance.toFixed(2)}
            </Text>
          </View>
          <View style={styles.summaryBox}>
            <Text style={styles.summaryLabel}>Monthly Budget</Text>
            <Text style={styles.summaryValue}>
              ${summary.budgetAmount.toFixed(2)}
            </Text>
          </View>
          <View style={styles.summaryBox}>
            <Text style={styles.summaryLabel}>Net Flow (For this Report)</Text>
            <Text
              style={[
                styles.summaryValue,
                { color: summary.netFlow >= 0 ? "green" : "red" },
              ]}
            >
              ${summary.netFlow.toFixed(2)}
            </Text>
          </View>
        </View>
      </View>

      {/* 3. Transactions Table */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>All Transactions</Text>
        <View style={styles.table}>
          {/* Table Header */}
          <View style={[styles.tableRow, styles.tableHeader]}>
            <View style={[styles.tableCol, styles.colDate]}>
              <Text style={styles.tableCell}>Date</Text>
            </View>
            <View style={[styles.tableCol, styles.colDesc]}>
              <Text style={styles.tableCell}>Description</Text>
            </View>
            <View style={[styles.tableCol, styles.colCat]}>
              <Text style={styles.tableCell}>Category</Text>
            </View>
            <View style={[styles.tableCol, styles.colAmount]}>
              <Text style={styles.tableCell}>Amount</Text>
            </View>
          </View>

          {/* Table Body */}
          {transactions.map((tx) => (
            <View style={styles.tableRow} key={tx.id}>
              <View style={[styles.tableCol, styles.colDate]}>
                <Text style={styles.tableCell}>
                  {new Date(tx.date).toLocaleDateString()}
                </Text>
              </View>
              <View style={[styles.tableCol, styles.colDesc]}>
                <Text style={styles.tableCell}>{tx.description}</Text>
              </View>
              <View style={[styles.tableCol, styles.colCat]}>
                <Text style={styles.tableCell}>{tx.category}</Text>
              </View>
              <View style={[styles.tableCol, styles.colAmount]}>
                <Text
                  style={[
                    styles.tableCell,
                    { color: tx.type === "EXPENSE" ? "red" : "green" },
                  ]}
                >
                  {tx.type === "EXPENSE" ? "-" : "+"}$
                  {tx.amount.toFixed(2)}
                </Text>
              </View>
            </View>
          ))}
          {transactions.length === 0 && (
            <View style={styles.tableRow}>
              <View style={[styles.tableCol, { width: "100%" }]}>
                <Text style={[styles.tableCell, { textAlign: "center" }]}>
                  No transactions found for this filter.
                </Text>
              </View>
            </View>
          )}
        </View>
      </View>

      {/* 4. Page Footer */}
      <View style={styles.footer} fixed>
        <Text
          render={({ pageNumber, totalPages }) =>
            `Page ${pageNumber} of ${totalPages}`
          }
        />
      </View>
    </Page>
  </Document>
);