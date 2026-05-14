#ifndef ZOMBIE_H
#define ZOMBIE_H

#include "Node.h"
#include <vector>

class Zombie {
public:
    Zombie(int x, int y) : x(x), y(y) {}
    
    void moveRandomly(class Grid& grid);
    
    int getX() const { return x; }
    int getY() const { return y; }

private:
    int x, y;
};

#endif // ZOMBIE_H
