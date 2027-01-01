package com.semestersurvival.game.shop;

import java.util.ArrayList;
import java.util.List;

import com.semestersurvival.game.student.StatType;
import com.semestersurvival.game.student.Student;

/** Food, drinks and medicine: used once from the bag, then they are gone. */
public class Consumable extends Item {

    private final String verb;
    private int energy;
    private int stress;
    private int health;

    /** @param verb the button text, like "Eat", "Drink" or "Take" */
    public Consumable(String id, String name, String description, Section section, int price, String verb) {
        super(id, name, description, section, price);
        this.verb = verb;
    }

    public Consumable energy(int amount) {
        this.energy = amount;
        return this;
    }

    /** Negative takes stress away. Positive adds some, like an energy drink does. */
    public Consumable stress(int amount) {
        this.stress = amount;
        return this;
    }

    public Consumable health(int amount) {
        this.health = amount;
        return this;
    }

    @Override
    public String use(Student student) {
        student.change(StatType.ENERGY, energy);
        student.change(StatType.STRESS, stress);
        student.change(StatType.HEALTH, health);

        List<String> effects = new ArrayList<>();
        if (energy != 0) {
            effects.add(signed(energy) + " energy");
        }
        if (stress != 0) {
            effects.add(signed(stress) + " stress");
        }
        if (health != 0) {
            effects.add(signed(health) + " health");
        }
        return getName() + ": " + String.join(", ", effects);
    }

    @Override
    public String useLabel() {
        return verb;
    }

    @Override
    public boolean isKept() {
        return false;
    }

    private static String signed(int amount) {
        return amount > 0 ? "+" + amount : String.valueOf(amount);
    }
}
