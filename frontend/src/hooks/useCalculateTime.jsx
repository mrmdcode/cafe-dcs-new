import moment from "moment";

const useCalculateDisableTime = () => {
  let times = [];

  let hours;
  let min;

  const calculateValidTimes = (startTime, endTime) => {
    times = [];
    let currentDate = moment(startTime, "HH:mm");
    const end = moment(endTime, "HH:mm");

    for (; currentDate.isBefore(end); currentDate.add(1, "minutes")) {
      times.push(currentDate.format("HH:mm"));
    }

    times.push(end.format("HH:mm"));

    hours = times.map((time) => {
      const [hour, minute] = time.split(":");
      return +hour;
    });

    min = times;

    return { hours, min };
  };

  return { calculateValidTimes };
};

export default useCalculateDisableTime;
