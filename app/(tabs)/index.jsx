import { useAppContext } from "@/context";
import { useState } from "react";
import Checkbox from "expo-checkbox";

import {
  Image,
  View,
  Text,
  Platform,
  ScrollView,
  Pressable,
  ImageBackground,
  Dimensions,
  TextInput,
  BackHandler,
  StyleSheet,
  Alert,
} from "react-native";

export default function HomeScreen() {
  const [tasks, setTasks] = useState([]);
  const [value, setValue] = useState("");
  const [taskName, settaskName] = useState("");
  const [taskId, setTaskId] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const addTask = () => {
    const newTab = [...tasks];
    newTab.push({
      id: Date.now(),
      name: value,
      status: false,
    });
    setValue("");
    setTasks(newTab);
  };
  const completeTask = (index) => {
    const newTab = [...tasks];
    newTab[index].status = !newTab[index].status;
    setTasks(newTab);
  };
  const deleteTask = (index) => {
    const newTab = [...tasks];
    const newTasks = newTab.filter((task) => task.name !== newTab[index].name);
    setTasks(newTasks);
  };
  const updatedTask = (task) => {
    setIsOpen(true);
    setTaskId(task.id);
    settaskName(task.name);
  };
  const updateTask = () => {
    const newTab = [...tasks];
    const task = newTab.find((item) => item.id === taskId);
    task.name = taskName;
    setTasks(newTab);
    setIsOpen(false);
  };

  return (
    <>
      <View
        className={`fixed inset-0 z-40 w-full h-full bg-gray-700/50 ${
          isOpen ? "block" : "hidden"
        }`}
      ></View>
      <View
        className={`fixed bg-white w-[70vw] h-[50vh] z-50 rounded-lg left-1/2 -translate-x-1/2 ${
          isOpen ? "top-1/2 -translate-y-1/2" : "-top-[200%]"
        } transition-all duration-200`}
      >
        <View className="flex flex-col items-center justify-center w-full h-full gap-y-7">
          <h1 className="text-xl font-semibold">Enter the New Task Name </h1>
          <TextInput
            className="px-2 py-2 border rounded-lg w-[80%] text-center text-lg"
            value={taskName}
            onChange={(e) => settaskName(e.target.value)}
          ></TextInput>
          <Pressable
            onPress={updateTask}
            className="bg-[#0ba976] px-2 py-2 rounded-lg  w-[80%] "
          >
            <Text className="text-lg text-center text-white">Submit</Text>
          </Pressable>
        </View>
      </View>
      <View className="flex flex-col">
        <View className=" h-[30vh] bg-gradient-to-br from-[#677ae5] to-[#764ba3] rounded-b-lg flex items-center justify-center">
          <Text
            style={style.text}
            className="text-4xl font-semibold text-white"
          >
            Simple Todo
          </Text>
        </View>
        <View className="flex flex-col gap-10 px-2 py-5">
          <View className="flex flex-row items-center justify-center px-2 gap-x-2">
            <TextInput
              onChange={(e) => setValue(e.target.value)}
              value={value}
              placeholder="Enter Task Name Here"
              className="w-full px-2 py-2 text-lg border rounded-lg focus:outline-none"
            ></TextInput>
            <Pressable
              onPress={() => addTask()}
              className="bg-[#0ba976] px-2 py-2 rounded-lg focus:outline-none"
            >
              <Text className="text-lg text-white select-none">+ Add Task</Text>
            </Pressable>
          </View>
          <View className="flex flex-col justify-center px-2 gap-y-5">
            {tasks?.map((task, index) => (
              <View
                key={task.id}
                className="flex flex-row items-center justify-between px-2 py-2 border rounded-lg"
              >
                <View className="flex flex-row items-center gap-2">
                  <Checkbox
                    onPress={() => (task.status = true)}
                    value={task.status}
                    onValueChange={() => completeTask(index)}
                  />
                  <h1
                    className={`${
                      task.status && "text-gray-400/40 line-through"
                    } text-xl capitalize`}
                  >
                    {task.name}
                  </h1>
                </View>
                <View className="flex flex-row items-center gap-2">
                  <Pressable
                    onPress={() => updatedTask(task)}
                    className="px-2 py-2 bg-yellow-600 rounded-lg"
                  >
                    <Text className="text-white">Modify</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => deleteTask(index)}
                    className="px-2 py-2 bg-red-600 rounded-lg"
                  >
                    <Text className="text-white">Delete</Text>
                  </Pressable>
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>
    </>
  );
}

const style = StyleSheet.create({
  text: {
    fontFamily: "Poppins",
  },
});
