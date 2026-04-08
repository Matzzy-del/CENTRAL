export type Category = {
  id: string;
  name: string;
  icon: string;
  guidesCount: number;
};

export type Guide = {
  id: string;
  categoryId: string;
  title: string;
  timeToRead: string;
  whatIs: string[];
  whyItHappens: string;
  whatToDo: string[];
  exercise: {
    title: string;
    steps: string[];
  };
};

export type Progress = {
  completedGuides: string[];
};
