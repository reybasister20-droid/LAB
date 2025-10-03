
const courses = [
  { code: "CS101", title: "Intro to Computer Science", credits: 3, department: "Computer Science" },
  { code: "MATH201", title: "Calculus II", credits: 4, department: "Mathematics" },
  { code: "ENG150", title: "English Literature", credits: 2, department: "English" },
  { code: "CS202", title: "Data Structures", credits: 4, department: "Computer Science" },
  { code: "BIO101", title: "Biology Basics", credits: 3, department: "Biology" },
  { code: "HIST101", title: "World History", credits: 3, department: "History" }
];

function getTotalCredits(courses) {
  return courses.reduce((total, course) => total + course.credits, 0);
}

function filterByDepartment(courses, department) {
  return courses.filter(course => course.department === department);
}

function findHighestCreditCourse(courses) {
  return courses.reduce((maxCourse, course) => 
    course.credits > maxCourse.credits ? course : maxCourse
  );
}

function groupCoursesByCreditRange(courses) {
  const groups = {
    "1-2": [],
    "3-4": [],
    "5+": []
  };

  courses.forEach(course => {
    if (course.credits <= 2) {
      groups["1-2"].push(course);
    } else if (course.credits <= 4) {
      groups["3-4"].push(course);
    } else {
      groups["5+"].push(course);
    }
  });

  return groups;
}

function fetchNewCourses() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newCourses = [
        { code: "PHYS101", title: "Physics Fundamentals", credits: 3, department: "Physics" },
        { code: "CS303", title: "Algorithms", credits: 5, department: "Computer Science" }
      ];
      resolve(newCourses);
    }, 2000); 
  });
}

(async () => {
  console.log("Total Credits:", getTotalCredits(courses));
  console.log("Computer Science Courses:", filterByDepartment(courses, "Computer Science"));
  console.log("Course with Highest Credits:", findHighestCreditCourse(courses));
  console.log("Grouped by Credit Range:", groupCoursesByCreditRange(courses));

  console.log("Fetching new courses...");
  const newCourses = await fetchNewCourses();
  console.log("New Courses:", newCourses);
})();

