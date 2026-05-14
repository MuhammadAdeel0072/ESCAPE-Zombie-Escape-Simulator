cmake_minimum_required(VERSION 3.10)
project(ESCAPE)

set(CMAKE_CXX_STANDARD 17)

include_directories(src/cpp)

add_executable(ESCAPE 
    src/cpp/main.cpp 
    src/cpp/Grid.cpp 
    src/cpp/Algorithms.cpp
    src/cpp/Zombie.cpp
    src/cpp/GameEngine.cpp
)
