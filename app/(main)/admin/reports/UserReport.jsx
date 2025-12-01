import React from "react";
import { Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: { padding: 30, fontFamily: "Helvetica" },
  header: { marginBottom: 20, textAlign: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 12, color: '#666', marginBottom: 5 },
  table: { display: "table", width: "auto", borderStyle: "solid", borderWidth: 1, borderColor: "#eee" },
  tableRow: { margin: "auto", flexDirection: "row" },
  tableHeader: { backgroundColor: "#f4f4f4", fontWeight: 'bold' },
  tableCol: { borderStyle: "solid", borderWidth: 1, borderColor: "#eee", padding: 5 },
  tableCell: { margin: "auto", marginTop: 5, fontSize: 10 },
  colName: { width: "30%" },
  colJoined: { width: "20%" },
  colStats: { width: "25%" },
  colBalance: { width: "25%" },
});

export const UserReport = ({ users, generatedAt }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>User Management Report</Text>
        <Text style={styles.subtitle}>Total Users: {users.length} | Generated: {generatedAt}</Text>
      </View>
      <View style={styles.table}>
        <View style={[styles.tableRow, styles.tableHeader]}>
          <View style={[styles.tableCol, styles.colName]}><Text style={styles.tableCell}>User</Text></View>
          <View style={[styles.tableCol, styles.colJoined]}><Text style={styles.tableCell}>Joined</Text></View>
          <View style={[styles.tableCol, styles.colStats]}><Text style={styles.tableCell}>Activity</Text></View>
          <View style={[styles.tableCol, styles.colBalance]}><Text style={styles.tableCell}>Balance</Text></View>
        </View>
        {users.map((user, i) => (
          <View key={i} style={styles.tableRow}>
            <View style={[styles.tableCol, styles.colName]}>
              <Text style={styles.tableCell}>{user.name}</Text>
              <Text style={[styles.tableCell, {fontSize: 8, color: '#666'}]}>{user.email}</Text>
            </View>
            <View style={[styles.tableCol, styles.colJoined]}><Text style={styles.tableCell}>{new Date(user.createdAt).toLocaleDateString()}</Text></View>
            <View style={[styles.tableCol, styles.colStats]}>
              <Text style={styles.tableCell}>{user._count.accounts} Accts / {user._count.transactions} Txns</Text>
            </View>
            <View style={[styles.tableCol, styles.colBalance]}><Text style={styles.tableCell}>${user.balance.toFixed(2)}</Text></View>
          </View>
        ))}
      </View>
    </Page>
  </Document>
);