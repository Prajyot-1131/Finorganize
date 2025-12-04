import React from "react";
import { Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: { padding: 30, fontFamily: "Helvetica" },
  header: { marginBottom: 20, textAlign: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 12, color: '#666', marginBottom: 5 },
  section: { marginBottom: 15 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10, borderBottom: '1px solid #eee', paddingBottom: 5 },
  statGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  statBox: { width: '23%', padding: 10, border: '1px solid #eee', borderRadius: 5 },
  statLabel: { fontSize: 10, color: '#666' },
  statValue: { fontSize: 14, fontWeight: 'bold', marginTop: 5 },
  table: { display: "table", width: "auto", borderStyle: "solid", borderWidth: 1, borderColor: "#eee" },
  tableRow: { margin: "auto", flexDirection: "row" },
  tableHeader: { backgroundColor: "#f4f4f4", fontWeight: 'bold' },
  tableCol: { borderStyle: "solid", borderWidth: 1, borderColor: "#eee", padding: 5 },
  tableCell: { margin: "auto", marginTop: 5, fontSize: 10 },
  colUser: { width: "25%" },
  colAmount: { width: "15%" },
  colType: { width: "15%" },
  colAccount: { width: "20%" },
  colDate: { width: "25%" },
});

// --- Helper to safely format dates for PDF ---
const formatDate = (dateInput) => {
  if (!dateInput) return "N/A";
  const date = new Date(dateInput);
  if (isNaN(date.getTime())) return "Invalid Date";
  return date.toLocaleDateString();
};

export const DashboardReport = ({ stats, suspiciousTransactions, generatedAt }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>Admin Dashboard Report</Text>
        <Text style={styles.subtitle}>Generated: {generatedAt || "N/A"}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Platform Overview</Text>
        <View style={styles.statGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Total Users</Text>
            <Text style={styles.statValue}>{stats?.totalUsers || 0}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Total Transactions</Text>
            <Text style={styles.statValue}>{stats?.totalTransactions || 0}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Total Volume</Text>
            <Text style={styles.statValue}>
               ₹{(stats?.totalVolume || 0).toLocaleString()}
            </Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Active Accounts</Text>
            <Text style={styles.statValue}>{stats?.totalAccounts || 0}</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Suspicious Activity (High Value)</Text>
        <View style={styles.table}>
          {/* Table Header */}
          <View style={[styles.tableRow, styles.tableHeader]}>
            <View style={[styles.tableCol, styles.colUser]}><Text style={styles.tableCell}>User</Text></View>
            <View style={[styles.tableCol, styles.colAmount]}><Text style={styles.tableCell}>Amount</Text></View>
            <View style={[styles.tableCol, styles.colType]}><Text style={styles.tableCell}>Type</Text></View>
            <View style={[styles.tableCol, styles.colAccount]}><Text style={styles.tableCell}>Account</Text></View>
            <View style={[styles.tableCol, styles.colDate]}><Text style={styles.tableCell}>Date</Text></View>
          </View>
          
          {/* Table Rows */}
          {(suspiciousTransactions || []).map((tx, i) => (
            <View key={i} style={styles.tableRow}>
              <View style={[styles.tableCol, styles.colUser]}>
                <Text style={styles.tableCell}>{tx.user?.name || "Unknown"}</Text>
                <Text style={[styles.tableCell, {fontSize: 8, color: '#666'}]}>{tx.user?.email || "No Email"}</Text>
              </View>
              <View style={[styles.tableCol, styles.colAmount]}>
                <Text style={styles.tableCell}>${(tx.amount || 0).toLocaleString()}</Text>
              </View>
              <View style={[styles.tableCol, styles.colType]}>
                <Text style={styles.tableCell}>{tx.type || "N/A"}</Text>
              </View>
              <View style={[styles.tableCol, styles.colAccount]}>
                <Text style={styles.tableCell}>{tx.account?.name || "N/A"}</Text>
              </View>
              <View style={[styles.tableCol, styles.colDate]}>
                {/* FIX: Use safe date formatter */}
                <Text style={styles.tableCell}>{formatDate(tx.date)}</Text>
              </View>
            </View>
          ))}

          {/* Empty State */}
          {(!suspiciousTransactions || suspiciousTransactions.length === 0) && (
             <View style={[styles.tableRow]}>
                 <View style={[styles.tableCol, {width: "100%"}]}>
                     <Text style={[styles.tableCell, {textAlign: 'center'}]}>No suspicious transactions found.</Text>
                 </View>
             </View>
          )}
        </View>
      </View>
    </Page>
  </Document>
);