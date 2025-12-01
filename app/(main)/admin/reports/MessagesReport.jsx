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
  colDate: { width: "20%" },
  colSender: { width: "25%" },
  colMessage: { width: "40%" },
  colStatus: { width: "15%" },
});

export const MessagesReport = ({ messages, generatedAt }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>Support Messages Report</Text>
        <Text style={styles.subtitle}>Total Messages: {messages.length} | Generated: {generatedAt}</Text>
      </View>
      <View style={styles.table}>
        <View style={[styles.tableRow, styles.tableHeader]}>
          <View style={[styles.tableCol, styles.colDate]}><Text style={styles.tableCell}>Received</Text></View>
          <View style={[styles.tableCol, styles.colSender]}><Text style={styles.tableCell}>Sender</Text></View>
          <View style={[styles.tableCol, styles.colMessage]}><Text style={styles.tableCell}>Message</Text></View>
          <View style={[styles.tableCol, styles.colStatus]}><Text style={styles.tableCell}>Status</Text></View>
        </View>
        {messages.map((msg, i) => (
          <View key={i} style={styles.tableRow}>
            <View style={[styles.tableCol, styles.colDate]}><Text style={styles.tableCell}>{new Date(msg.createdAt).toLocaleDateString()}</Text></View>
            <View style={[styles.tableCol, styles.colSender]}>
              <Text style={styles.tableCell}>{msg.fullName}</Text>
              <Text style={[styles.tableCell, {fontSize: 8, color: '#666'}]}>{msg.email}</Text>
            </View>
            <View style={[styles.tableCol, styles.colMessage]}><Text style={styles.tableCell}>{msg.message}</Text></View>
            <View style={[styles.tableCol, styles.colStatus]}><Text style={styles.tableCell}>{msg.status}</Text></View>
          </View>
        ))}
      </View>
    </Page>
  </Document>
);