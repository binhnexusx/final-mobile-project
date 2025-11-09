import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from "react-native";

interface Student {
  id: string;
  name: string;
  age: number;
  score: number;
}

const StudentManagement: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([
    { id: "1", name: "Nguyen Van A", age: 20, score: 8.5 },
    { id: "2", name: "Tran Thi B", age: 19, score: 9.0 },
    { id: "3", name: "Le Van C", age: 21, score: 7.5 },
  ]);

  // State cho form thêm/sửa học sinh
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [score, setScore] = useState("");
  const [editId, setEditId] = useState<string | null>(null);

  // State cho lọc
  const [filterAge, setFilterAge] = useState("");
  const [filterScore, setFilterScore] = useState("");
  const [filterName, setFilterName] = useState("");

  // Thêm học sinh mới
  const addStudent = () => {
    if (!name || !age || !score) {
      Alert.alert("Lỗi", "Vui lòng nhập đầy đủ thông tin");
      return;
    }

    const newStudent: Student = {
      id: Date.now().toString(),
      name,
      age: parseInt(age),
      score: parseFloat(score),
    };

    setStudents([...students, newStudent]);
    clearForm();
  };

  // Sửa thông tin học sinh
  const updateStudent = () => {
    if (!editId) return;

    setStudents(
      students.map((student) =>
        student.id === editId
          ? { ...student, name, age: parseInt(age), score: parseFloat(score) }
          : student
      )
    );
    clearForm();
    setEditId(null);
  };

  // Xóa học sinh
  const deleteStudent = (id: string) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  // Lọc học sinh
  const filteredStudents = students.filter((student) => {
    const ageMatch = filterAge ? student.age > parseInt(filterAge) : true;
    const scoreMatch = filterScore
      ? student.score > parseFloat(filterScore)
      : true;
    const nameMatch = filterName
      ? student.name.toLowerCase().includes(filterName.toLowerCase())
      : true;
    return ageMatch && scoreMatch && nameMatch;
  });

  // Sắp xếp theo điểm (cao -> thấp)
  const sortByScore = () => {
    setStudents([...students].sort((a, b) => b.score - a.score));
  };

  // Tính số học sinh có điểm trên 8
  const countHighScoreStudents = () => {
    return students.filter((student) => student.score > 8).length;
  };

  // Xóa form
  const clearForm = () => {
    setName("");
    setAge("");
    setScore("");
  };

  // Chọn học sinh để sửa
  const selectStudentToEdit = (student: Student) => {
    setEditId(student.id);
    setName(student.name);
    setAge(student.age.toString());
    setScore(student.score.toString());
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quản lý học sinh</Text>

      {/* Form nhập thông tin */}
      <TextInput
        style={styles.input}
        placeholder="Tên học sinh"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Tuổi"
        value={age}
        keyboardType="numeric"
        onChangeText={setAge}
      />
      <TextInput
        style={styles.input}
        placeholder="Điểm"
        value={score}
        keyboardType="numeric"
        onChangeText={setScore}
      />

      <View style={styles.buttonContainer}>
        <Button
          title={editId ? "Cập nhật" : "Thêm"}
          onPress={editId ? updateStudent : addStudent}
        />
        <Button title="Xóa form" onPress={clearForm} />
      </View>

      {/* Form lọc */}
      <Text style={styles.subtitle}>Lọc học sinh</Text>
      <TextInput
        style={styles.input}
        placeholder="Tuổi (>)"
        value={filterAge}
        keyboardType="numeric"
        onChangeText={setFilterAge}
      />
      <TextInput
        style={styles.input}
        placeholder="Điểm (>)"
        value={filterScore}
        keyboardType="numeric"
        onChangeText={setFilterScore}
      />
      <TextInput
        style={styles.input}
        placeholder="Tên (tìm kiếm)"
        value={filterName}
        onChangeText={setFilterName}
      />

      {/* Sắp xếp và thống kê */}
      <View style={styles.buttonContainer}>
        <Button title="Sắp xếp theo điểm" onPress={sortByScore} />
        <Text style={styles.stats}>
          Số học sinh điểm {">"} 8: {countHighScoreStudents()}
        </Text>
      </View>

      {/* Danh sách học sinh */}
      <FlatList
        data={filteredStudents}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.studentItem}>
            <Text>
              {item.name} - Tuổi: {item.age} - Điểm: {item.score}
            </Text>
            <View style={styles.actionButtons}>
              <TouchableOpacity onPress={() => selectStudentToEdit(item)}>
                <Text style={styles.actionText}>Sửa</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => deleteStudent(item.id)}>
                <Text style={[styles.actionText, { color: "red" }]}>Xóa</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    marginVertical: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  studentItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  actionButtons: {
    flexDirection: "row",
    gap: 20,
  },
  actionText: {
    color: "blue",
    fontWeight: "600",
  },
  stats: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 10,
  },
});

export default StudentManagement;
