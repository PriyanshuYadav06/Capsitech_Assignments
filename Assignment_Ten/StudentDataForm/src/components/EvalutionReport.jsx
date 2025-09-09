import React from "react";
import {
  Document,
  Page,
  StyleSheet,
  Text,
  View,
  PDFViewer,
} from "@react-pdf/renderer";
// i am importing data here manually replace this
import { evaluationData } from "../data/evaluationData";
const styles = StyleSheet.create({
  page: {
    padding: 15,
    fontSize: 9,
    fontFamily: "Helvetica",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 20,
    fontFamily: "Helvetica-Bold",
  },
  table: {
    display: "table",
    width: "auto",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#bdbdbd",
    borderBottomWidth: 0,
    borderRightWidth: 0,
  },
  row: {
    flexDirection: "row",
    alignItems: "stretch",
  },
  header: {
    backgroundColor: "#f2f2f2",
    fontFamily: "Helvetica-Bold",
  },
  summaryRow: {
    backgroundColor: "#f9f9f9",
    fontFamily: "Helvetica-Bold",
  },
  cell: {
    borderBottomWidth: 1,
    borderRightWidth: 1,
    borderColor: "#bdbdbd",
    padding: 5,
    justifyContent: "center",
  },
  cellText: {
    fontFamily: "Helvetica",
    textAlign: "center",
    wordBreak: "break-word",
  },
  headerText: {
    fontFamily: "Helvetica-Bold",
    textAlign: "center",
  },
  summaryText: {
    fontFamily: "Helvetica-Bold",
  },
  textLeft: {
    textAlign: "left",
  },
  teamText: {
    transform: "rotate(-90deg) translateX(-15)",
    fontFamily: "Helvetica-Bold",
    width: 80,
    textAlign: "center",
  },
  verticallyMerged: { borderBottomWidth: 0 },
  teamSeparator: { borderBottomColor: "#000", borderBottomWidth: 2 },
  lastCell: { borderRightWidth: 0 },
  teamCell: { width: 50, alignItems: "center" },
  studentCell: { flex: 1, alignItems: "flex-start" },
  evaluatorCell: { flex: 0.9, alignItems: "flex-start" },
  markCell: { flex: 1, alignItems: "center" },
});
const criteriaColumns = [
  "Project\nOverview",
  "Technical\nExecution",
  "Code\nQuality",
  "Use of\nTechnology",
  "Innovation &\nCreativity",
  "Presentation\n(Clarity, Flow, Design)",
  "Communication\nSkills",
  "Team\nCoordination",
  "Individual\nContribution",
  "Project Impact\n& Usability",
];
const mapLabelToField = {
  "Project\nOverview": "projectOverview",
  "Technical\nExecution": "technicalExecution",
  "Code\nQuality": "codeQuality",
  "Use of\nTechnology": "useOfTechnology",
  "Innovation &\nCreativity": "innovation",
  "Presentation\n(Clarity, Flow, Design)": "presentation",
  "Communication\nSkills": "communication",
  "Team\nCoordination": "teamCoordination",
  "Individual\nContribution": "individualContribution",
  "Project Impact\n& Usability": "projectImpact",
};
const getAverage = (arr) => {
  const numericValues = arr.filter((v) => typeof v === "number" && !isNaN(v));
  if (numericValues.length === 0) return "-";
  const sum = numericValues.reduce((acc, val) => acc + val, 0);
  return (sum / numericValues.length).toFixed(2);
};
export default function EvaluationPDF() {
  return (
    <PDFViewer width="100%" height="900">
      <Document>
        <Page size="A3" orientation="landscape" style={styles.page}>
          <Text style={styles.title}>Student Evaluation Summary</Text>

          <View style={styles.table}>
            {/* === TABLE HEADER === */}
            <View style={[styles.row, styles.header]} fixed>
              <View style={[styles.cell, styles.teamCell]}>
                <Text style={styles.headerText}>Teams</Text>
              </View>
              <View style={[styles.cell, styles.studentCell]}>
                <Text style={[styles.headerText, styles.textLeft]}>
                  Student Name
                </Text>
              </View>
              <View style={[styles.cell, styles.evaluatorCell]}>
                <Text style={[styles.headerText, styles.textLeft]}>
                  Evaluator Name
                </Text>
              </View>
              {criteriaColumns.map((col) => (
                <View key={col} style={[styles.cell, styles.markCell]}>
                  <Text style={styles.headerText}>{col}</Text>
                </View>
              ))}
              <View style={[styles.cell, styles.markCell]}>
                <Text style={styles.headerText}>Average Marks</Text>
              </View>
              <View style={[styles.cell, styles.markCell, styles.lastCell]}>
                <Text style={styles.headerText}>Overall Average Marks</Text>
              </View>
            </View>
            {evaluationData.map((team, tIdx) => {
              const teamTotalRows = team.students.reduce(
                (acc, student) => acc + student.evaluations.length + 1,
                0
              );
              let teamRowCounter = 0;

              return (
                <React.Fragment key={tIdx}>
                  {team.students.map((student, sIdx) => {
                    const studentCriteriaAvgs = {};
                    criteriaColumns.forEach((col) => {
                      const field = mapLabelToField[col];
                      const values = student.evaluations.map(
                        (ev) => ev.marks[field]
                      );
                      studentCriteriaAvgs[field] = getAverage(values);
                    });
                    const numericStudentAvgs = Object.values(
                      studentCriteriaAvgs
                    )
                      .filter((avg) => avg !== "-")
                      .map((avg) => parseFloat(avg));
                    const overallStudentAvg = getAverage(numericStudentAvgs);

                    return (
                      <React.Fragment key={sIdx}>
                        {student.evaluations.map((evaluation, eIdx) => {
                          teamRowCounter++;
                          const isLastRowOfTeam =
                            teamRowCounter === teamTotalRows;
                          const isMergedTeamCell = !isLastRowOfTeam;
                          const isLastEvaluationRowForStudent =
                            eIdx === student.evaluations.length - 1;
                          const marksAsArray = Object.values(evaluation.marks);
                          const evaluatorAvg = getAverage(marksAsArray);

                          return (
                            <View key={eIdx} style={styles.row} wrap={false}>
                              <View
                                style={[
                                  styles.cell,
                                  styles.teamCell,
                                  isMergedTeamCell && styles.verticallyMerged,
                                  isLastRowOfTeam && styles.teamSeparator,
                                ]}
                              >
                                {sIdx === 0 && eIdx === 0 && (
                                  <Text style={styles.teamText}>
                                    {team.team}
                                  </Text>
                                )}
                              </View>
                              <View
                                style={[
                                  styles.cell,
                                  styles.studentCell,
                                  !isLastEvaluationRowForStudent &&
                                    styles.verticallyMerged,
                                ]}
                              >
                                <Text
                                  style={[styles.cellText, styles.textLeft]}
                                >
                                  {eIdx === 0 ? student.name : ""}
                                </Text>
                              </View>
                              <View style={[styles.cell, styles.evaluatorCell]}>
                                <Text
                                  style={[styles.cellText, styles.textLeft]}
                                >
                                  {evaluation.evaluator}
                                </Text>
                              </View>
                              {criteriaColumns.map((col) => {
                                const field = mapLabelToField[col];
                                const value = evaluation.marks[field];
                                return (
                                  <View
                                    key={col}
                                    style={[styles.cell, styles.markCell]}
                                  >
                                    <Text style={styles.cellText}>
                                      {value ?? "-"}
                                    </Text>
                                  </View>
                                );
                              })}
                              <View style={[styles.cell, styles.markCell]}>
                                <Text style={styles.cellText}>
                                  {evaluatorAvg}
                                </Text>
                              </View>
                              <View
                                style={[
                                  styles.cell,
                                  styles.markCell,
                                  styles.lastCell,
                                  !isLastEvaluationRowForStudent &&
                                    styles.verticallyMerged,
                                ]}
                              >
                                <Text style={styles.cellText}>
                                  {eIdx === 0 ? overallStudentAvg : ""}
                                </Text>
                              </View>
                            </View>
                          );
                        })}
                        {(() => {
                          teamRowCounter++;
                          const isLastRowOfTeam =
                            teamRowCounter === teamTotalRows;
                          const teamCellStyle = [
                            styles.cell,
                            styles.teamCell,
                            styles.verticallyMerged,
                            isLastRowOfTeam && styles.teamSeparator,
                          ];

                          return (
                            <View
                              style={[styles.row, styles.summaryRow]}
                              wrap={false}
                            >
                              <View style={teamCellStyle}></View>
                              <View style={[styles.cell, styles.studentCell]}>
                                <Text
                                  style={[styles.summaryText, styles.textLeft]}
                                >
                                  Average Marks
                                </Text>
                              </View>
                              <View
                                style={[styles.cell, styles.evaluatorCell]}
                              ></View>
                              {criteriaColumns.map((col) => {
                                const field = mapLabelToField[col];
                                return (
                                  <View
                                    key={col}
                                    style={[styles.cell, styles.markCell]}
                                  >
                                    <Text style={styles.summaryText}>
                                      {studentCriteriaAvgs[field]}
                                    </Text>
                                  </View>
                                );
                              })}
                              <View
                                style={[styles.cell, styles.markCell]}
                              ></View>
                              <View
                                style={[
                                  styles.cell,
                                  styles.markCell,
                                  styles.lastCell,
                                ]}
                              ></View>
                            </View>
                          );
                        })()}
                      </React.Fragment>
                    );
                  })}
                </React.Fragment>
              );
            })}
          </View>
        </Page>
      </Document>
    </PDFViewer>
  );
}
