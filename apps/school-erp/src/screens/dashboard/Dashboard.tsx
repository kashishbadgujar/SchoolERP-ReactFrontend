import { Table } from 'antd';
import { useMemo } from 'react';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import { useAppContext } from '../../contexts/AppContext';

type StudentTotalType = {
  key: string;
  name: string;
  roll_no: string;
  totalMarks: string | number;
};

type SubjectStatisticsType = {
  key: string;
  subject: string;
  averageMarks: string | number;
  rank1: string;
  rank2: string;
  rank3: string;
};

function Dashboard() {
  const { currentClass, classStudentsData } = useAppContext();

  const currentClassData = useMemo(
    () => classStudentsData.find((item) => item.class === currentClass),
    [classStudentsData, currentClass],
  );

  const studentData = useMemo<StudentTotalType[]>(() => {
    if (!currentClassData) {
      return [];
    }

    return currentClassData.students.map((student) => {
      const subjects = [...student.coreSubjects, ...student.additionalSubjects];

      const enteredMarks = subjects.filter((subject) => subject.marks > 0);

      const total = enteredMarks.reduce((sum, subject) => sum + subject.marks, 0);

      return {
        key: student.roll_no,
        name: student.name,
        roll_no: student.roll_no,
        totalMarks: enteredMarks.length ? total : '-',
      };
    });
  }, [currentClassData]);

  const subjectData = useMemo<SubjectStatisticsType[]>(() => {
    if (!currentClassData || currentClassData.students.length === 0) {
      return [];
    }

    const subjectMap = new Map<string, { student: string; marks: number }[]>();

    currentClassData.students.forEach((student) => {
      [...student.coreSubjects, ...student.additionalSubjects].forEach((subject) => {
        if (!subjectMap.has(subject.name)) {
          subjectMap.set(subject.name, []);
        }

        subjectMap.get(subject.name)?.push({
          student: student.name,
          marks: subject.marks,
        });
      });
    });

    return Array.from(subjectMap.entries()).map(([subjectName, values]) => {
      const validMarks = values.filter((item) => item.marks > 0);

      const average =
        validMarks.length > 0
          ? Math.round(validMarks.reduce((sum, item) => sum + item.marks, 0) / validMarks.length)
          : '-';

      const topScorers = [...validMarks].sort((a, b) => b.marks - a.marks);

      return {
        key: subjectName,
        subject: subjectName,
        averageMarks: average,
        rank1: topScorers[0]?.student ?? '-',
        rank2: topScorers[1]?.student ?? '-',
        rank3: topScorers[2]?.student ?? '-',
      };
    });
  }, [currentClassData]);

  const studentColumns = [
    {
      title: 'Student Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Roll Number',
      dataIndex: 'roll_no',
      key: 'roll_no',
      align: 'center' as const,
    },
    {
      title: 'Total Marks',
      dataIndex: 'totalMarks',
      key: 'totalMarks',
      align: 'center' as const,
    },
  ];

  const subjectColumns = [
    {
      title: 'Subject',
      dataIndex: 'subject',
      key: 'subject',
    },
    {
      title: 'Average Marks',
      dataIndex: 'averageMarks',
      key: 'averageMarks',
      align: 'center' as const,
    },
    {
      title: 'Top Scorer Rank 1',
      dataIndex: 'rank1',
      key: 'rank1',
      align: 'center' as const,
    },
    {
      title: 'Top Scorer Rank 2',
      dataIndex: 'rank2',
      key: 'rank2',
      align: 'center' as const,
    },
    {
      title: 'Top Scorer Rank 3',
      dataIndex: 'rank3',
      key: 'rank3',
      align: 'center' as const,
    },
  ];

  return (
    <div className="pr-6 pb-8">
      <SectionHeader title="Student-wise Total Marks" />

      <Table
        bordered
        pagination={false}
        columns={studentColumns}
        dataSource={studentData}
        locale={{ emptyText: 'No Data' }}
        size="middle"
      />

      <div className="mt-10">
        <SectionHeader title="Subject-wise Average Marks & Top Scorers" />

        <Table
          bordered
          pagination={false}
          columns={subjectColumns}
          dataSource={subjectData}
          locale={{ emptyText: 'No Data' }}
          size="middle"
        />
      </div>
    </div>
  );
}

export default Dashboard;
