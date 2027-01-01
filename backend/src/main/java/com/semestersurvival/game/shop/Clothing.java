package com.semestersurvival.game.shop;

import com.semestersurvival.game.student.Student;

/** A shirt. Wearing it changes the colour of the player on the campus. */
public class Clothing extends Item {

    private final String colour;

    /** @param colour like "#2563eb", the same colours as on the character setup page */
    public Clothing(String id, String name, String description, Section section, int price, String colour) {
        super(id, name, description, section, price);
        this.colour = colour;
    }

    public String getColour() {
        return colour;
    }

    @Override
    public String use(Student student) {
        // shortcut: only the browser remembers what you wear, until each player has their own saved student
        return "You put on the " + getName();
    }

    @Override
    public String useLabel() {
        return "Wear";
    }

    @Override
    public boolean isKept() {
        return true;
    }
}
