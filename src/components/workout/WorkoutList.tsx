import {
  Checkbox,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import instance from "../../api/axiosInstance";
import { Workout } from "../../models/Workout";

interface Props {
  muscleValue: number;
  searchValue: string;
  checkedWorkouts: number[];
  setCheckedWorkouts: React.Dispatch<React.SetStateAction<number[]>>;
}

export default function WorkoutList({
  muscleValue,
  searchValue,
  checkedWorkouts,
  setCheckedWorkouts,
}: Props) {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [filterdWorkouts, setFilteredWorkouts] = useState<Workout[]>([]);

  const handleToggle = (workoutId: number) => () => {
    const currentIndex = checkedWorkouts.indexOf(workoutId);
    const newChecked = [...checkedWorkouts];

    /**
     * if 존재하지 않는 경우
     *  workoutId push
     * else 존재하는 경우
     *  workoutId 제거
     */
    if (currentIndex === -1) {
      newChecked.push(workoutId);
    } else {
      newChecked.splice(currentIndex, 1);
    }

    setCheckedWorkouts(newChecked);
  };

  const getWorkout = async () => {
    await instance
      .get("workout")
      .then(function (response) {
        setWorkouts(response.data.data);
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  useEffect(() => {
    getWorkout();
  }, []);

  const filterWorkouts = (): Workout[] => {
    return workouts.filter((workout) => {
      const muscleMatch: boolean =
        muscleValue === 0 || workout.muscleId === muscleValue;
      const nameMatch: boolean = workout.name.includes(searchValue);

      return muscleMatch && nameMatch;
    });
  };

  useEffect(() => {
    setFilteredWorkouts(filterWorkouts());
  }, [muscleValue, searchValue, workouts]);

  const listWorkouts = filterdWorkouts.map((workout: Workout) => (
    <ListItem
      key={workout.id}
      sx={{
        paddingX: 0,
        height: "64px",
        mb: "10px",
      }}
    >
      <ListItemButton
        role={undefined}
        onClick={handleToggle(workout.id)}
        sx={{
          paddingX: "5px",
        }}
      >
        <ListItemIcon
          sx={{
            minWidth: "30px",
          }}
        >
          <Checkbox
            edge="start"
            checked={checkedWorkouts.includes(workout.id)}
            tabIndex={-1}
            disableRipple
            size="small"
          />
        </ListItemIcon>

        <ListItemText>{workout.name}</ListItemText>
      </ListItemButton>
    </ListItem>
  ));

  return (
    <>
      <List
        sx={{
          height: "500px",
        }}
      >
        {listWorkouts}
      </List>
    </>
  );
}
