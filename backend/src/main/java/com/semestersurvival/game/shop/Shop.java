package com.semestersurvival.game.shop;

import java.util.ArrayList;
import java.util.Collections;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.Random;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.student.Student;

/**
 * The campus shop. Each section has a few random things on its shelf, and they change with every
 * time of day. Each morning one thing is the deal of the day, and it is cheaper.
 */
public class Shop {

    private final Random random;
    private final Map<Section, List<Item>> shelves = new EnumMap<>(Section.class);
    private Item deal;

    public Shop(Random random) {
        this.random = random;
        newDay();
    }

    /** The clock moved on: new things on the shelves. A new morning also brings a new deal. */
    public void nextTimeOfDay(boolean newMorning) {
        if (newMorning) {
            newDay();
        } else {
            restock();
        }
    }

    private void newDay() {
        deal = Catalog.ALL.get(random.nextInt(Catalog.ALL.size()));
        restock();
    }

    private void restock() {
        for (Section section : Section.values()) {
            List<Item> all = new ArrayList<>(Catalog.in(section));
            Collections.shuffle(all, random);
            List<Item> shelf = new ArrayList<>(all.subList(0, Math.min(GameRules.SHOP_ITEMS_PER_SECTION, all.size())));
            // The deal of the day stays on its shelf all day
            if (deal.getSection() == section && !shelf.contains(deal)) {
                shelf.set(shelf.size() - 1, deal);
            }
            shelves.put(section, List.copyOf(shelf));
        }
    }

    public List<Item> shelf(Section section) {
        return shelves.get(section);
    }

    public Item getDeal() {
        return deal;
    }

    /** What it costs today: less for the deal of the day. */
    public int priceOf(Item item) {
        if (item == deal) {
            return (int) Math.round(item.getPrice() * (1 - GameRules.SHOP_DEAL_DISCOUNT));
        }
        return item.getPrice();
    }

    /**
     * Buys one thing, if it is on the shelf, the student can pay for it, and doesn't already have it
     * (tools and clothes are only bought once). Otherwise nothing happens.
     *
     * @return what happened, for the player
     */
    public String buy(Item item, Student student, Bag bag) {
        if (!shelf(item.getSection()).contains(item)) {
            return item.getName() + " isn't on the shelf right now";
        }
        if (item.isKept() && bag.has(item)) {
            return "You already own the " + item.getName();
        }
        int price = priceOf(item);
        if (student.getMoney() < price) {
            return "You need Tk " + price + ", but you only have Tk " + student.getMoney();
        }

        student.spend(price);
        bag.add(item);
        item.bought(student);
        return "Bought " + item.getName() + " for Tk " + price;
    }
}
