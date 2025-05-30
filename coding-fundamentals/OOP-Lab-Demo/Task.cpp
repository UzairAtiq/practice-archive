#include <iostream>
#include <vector>
#include <fstream>
#include <string>
using namespace std;

class Course;
class Teacher;

class Student {
public:
    string studentID, name, email;
    vector<string> coursesEnrolled;

    void enrollCourse(const string& courseCode) {
        if (find(coursesEnrolled.begin(), coursesEnrolled.end(), courseCode) == coursesEnrolled.end()) {
            coursesEnrolled.push_back(courseCode);
        }
    }

    void dropCourse(const string& courseCode) {
        coursesEnrolled.erase(remove(coursesEnrolled.begin(), coursesEnrolled.end(), courseCode), coursesEnrolled.end());
    }

    void viewCourses() {
        cout << "Courses enrolled by " << name << ":\n";
        for (const string& c : coursesEnrolled) {
            cout << "- " << c << endl;
        }
    }
};

class Teacher {
public:
    string teacherID, name, email;
    vector<string> coursesTaught;

    void assignCourse(const string& courseCode) {
        coursesTaught.push_back(courseCode);
    }

    void removeCourse(const string& courseCode) {
        coursesTaught.erase(remove(coursesTaught.begin(), coursesTaught.end(), courseCode), coursesTaught.end());
    }

    void viewCourses() {
        cout << "Courses taught by " << name << ":\n";
        for (const string& c : coursesTaught) {
            cout << "- " << c << endl;
        }
    }
};

class Course {
public:
    string courseCode, courseName;
    Teacher* teacher;
    vector<string> studentsEnrolled;
    int maxCapacity;

    Course(string code, string name, Teacher* t, int cap) {
        courseCode = code;
        courseName = name;
        teacher = t;
        maxCapacity = cap;
    }

    bool addStudent(Student& student) {
        if (studentsEnrolled.size() < maxCapacity) {
            studentsEnrolled.push_back(student.studentID);
            student.enrollCourse(courseCode);
            return true;
        }
        return false;
    }

    void removeStudent(Student& student) {
        studentsEnrolled.erase(remove(studentsEnrolled.begin(), studentsEnrolled.end(), student.studentID), studentsEnrolled.end());
        student.dropCourse(courseCode);
    }

    void viewStudents() {
        cout << "Students enrolled in " << courseName << ":\n";
        for (const string& id : studentsEnrolled) {
            cout << "- " << id << endl;
        }
    }
};

// File handling helpers
void saveStudentData(const vector<Student>& students, const string& filename) {
    ofstream out(filename);
    for (const auto& s : students) {
        out << s.studentID << "," << s.name << "," << s.email << ",";
        for (const auto& c : s.coursesEnrolled) out << c << ";";
        out << endl;
    }
    out.close();
}

void saveCourseData(const vector<Course>& courses, const string& filename) {
    ofstream out(filename);
    for (const auto& c : courses) {
        out << c.courseCode << "," << c.courseName << "," << c.teacher->name << ",";
        for (const auto& s : c.studentsEnrolled) out << s << ";";
        out << endl;
    }
    out.close();
}

int main() {
    // Example setup
    Teacher t1 = {"T001", "Dr. Smith", "smith@uni.edu"};
    Student s1 = {"S001", "Alice", "alice@uni.edu"};
    Student s2 = {"S002", "Bob", "bob@uni.edu"};

    Course c1("CS101", "Intro to Programming", &t1, 2);
    t1.assignCourse("CS101");

    c1.addStudent(s1);
    c1.addStudent(s2);

    s1.viewCourses();
    t1.viewCourses();
    c1.viewStudents();

    // Saving data
    vector<Student> allStudents = {s1, s2};
    vector<Course> allCourses = {c1};

    saveStudentData(allStudents, "students.txt");
    saveCourseData(allCourses, "courses.txt");

    return 0;
}