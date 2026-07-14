import { Button, Form, Input, message, Modal } from 'antd';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { ClassStudentsDataType, useAppContext } from '../../contexts/AppContext';
import * as yup from 'yup';

type FormDataType = {
  name: string;
};

type PropsType = {
  isOpen: boolean;
  onCancel: () => void;
};

const addSubjectFormValidationSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required('Please enter subject name and try again.')
    .test('duplicate-subject', 'Subject already exists.', (value, testContext) => {
      const { currentClassData } = testContext.options.context as {
        currentClassData: ClassStudentsDataType | undefined;
      };

      if (
        !value ||
        !currentClassData ||
        !Array.isArray(currentClassData.students) ||
        currentClassData.students.length === 0
      ) {
        return true;
      }

      const subjectName = value.trim().toLowerCase();
      const firstStudent = currentClassData.students[0];

      const coreSubjectExists = firstStudent.coreSubjects.some(
        (subject) => subject.name.toLowerCase() === subjectName,
      );

      const additionalSubjectExists = firstStudent.additionalSubjects.some(
        (subject) => subject.name.toLowerCase() === subjectName,
      );

      return !(coreSubjectExists || additionalSubjectExists);
    }),
});

function AddSubjectForm({ isOpen, onCancel }: PropsType) {
  const { currentClass, classStudentsData, setClassStudentsData } = useAppContext();

  const currentClassData = Array.isArray(classStudentsData)
    ? classStudentsData.find((item) => {
        return item.class === currentClass;
      })
    : undefined;

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormDataType>({
    resolver: yupResolver(addSubjectFormValidationSchema),
    context: {
      currentClassData,
    },
    defaultValues: {
      name: '',
    },
  });

  const onSubmit = (data: FormDataType) => {
    if (currentClass === '') {
      message.error('Please select a class first.');
      return;
    }

    if (
      !currentClassData ||
      !Array.isArray(currentClassData.students) ||
      currentClassData.students.length === 0
    ) {
      message.error(
        'No student has been added for the selected class. Please add a student and then try again.',
      );
      return;
    }

    setClassStudentsData((prev) =>
      prev.map((item) =>
        item.class === currentClass
          ? {
              ...item,
              students: item.students.map((student) => ({
                ...student,
                additionalSubjects: [
                  ...student.additionalSubjects,
                  {
                    name: data.name.trim(),
                    marks: 0,
                  },
                ],
              })),
            }
          : item,
      ),
    );

    message.success('Subject has been added successfully.');

    reset();
    onCancel();
  };

  return (
    <Modal
      title="Add Subject"
      open={isOpen}
      footer={null}
      destroyOnHidden
      onCancel={() => {
        reset();
        onCancel();
      }}
    >
      {/* eslint-disable-next-line @typescript-eslint/no-misused-promises */}
      <Form layout="vertical" onFinish={handleSubmit(onSubmit)} className="mt-6">
        <Form.Item
          label={
            <span>
              <span className="text-red-500">*</span> Subject Name
            </span>
          }
          validateStatus={errors.name ? 'error' : ''}
          help={errors.name?.message}
        >
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <Input {...field} placeholder="Enter subject name" className="rounded-none" />
            )}
          />
        </Form.Item>

        <div className="flex justify-end gap-2">
          <Button
            className="rounded-none"
            onClick={() => {
              reset();
              onCancel();
            }}
          >
            Cancel
          </Button>

          <Button htmlType="submit" type="primary" className="rounded-none">
            Add Subject
          </Button>
        </div>
      </Form>
    </Modal>
  );
}

export default AddSubjectForm;
