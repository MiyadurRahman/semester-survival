package com.semestersurvival.game.shop;

/**
 * Something to wear: a shirt, pants, a cap, glasses, a gamchha or a backpack. It only changes how the player
 * looks. It stays in the bag, and the bag remembers what is being worn (see {@link Bag#use}).
 */
public class Clothing extends Item {

    private final Slot slot;
    private final String colour;

    /** @param colour like "#2563eb"; the browser paints the player's shirt, pants or cap in it */
    public Clothing(String id, String name, String description, Section section, int price, Slot slot, String colour) {
        super(id, name, description, section, price);
        this.slot = slot;
        this.colour = colour;
    }

    public Slot getSlot() {
        return slot;
    }

    public String getColour() {
        return colour;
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
