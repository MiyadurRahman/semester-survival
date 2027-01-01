package com.semestersurvival.game.shop;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.assertj.core.data.Offset.offset;

import java.util.Random;

import org.junit.jupiter.api.Test;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.activity.ActivityType;
import com.semestersurvival.game.activity.TimeSlot;
import com.semestersurvival.game.student.CalmMind;
import com.semestersurvival.game.student.HallResident;
import com.semestersurvival.game.student.NightOwl;
import com.semestersurvival.game.student.StatType;
import com.semestersurvival.game.student.Student;
import com.semestersurvival.game.student.StudentBuilder;

class ShopTest {

    private final Student student = new StudentBuilder()
            .name("Rafi")
            .livesIn(new HallResident()) // Tk 5,000 to start
            .trait(new NightOwl())
            .trait(new CalmMind())
            .build();

    private final Shop shop = new Shop(new Random(3));
    private final Bag bag = new Bag();

    @Test
    void everySectionHasAFewThingsOnItsShelf() {
        for (Section section : Section.values()) {
            assertThat(shop.shelf(section)).hasSize(GameRules.SHOP_ITEMS_PER_SECTION).doesNotHaveDuplicates();
        }
    }

    @Test
    void theDealOfTheDayIsCheaperAndStaysOnItsShelfAllDay() {
        Item deal = shop.getDeal();
        assertThat(shop.priceOf(deal)).isEqualTo((int) Math.round(deal.getPrice() * 0.7));

        for (int i = 0; i < 3; i++) {
            shop.nextTimeOfDay(false);
            assertThat(shop.getDeal()).isSameAs(deal);
            assertThat(shop.shelf(deal.getSection())).contains(deal);
        }
    }

    @Test
    void buyingCostsMoneyAndGoesInTheBag() {
        Item item = shop.shelf(Section.FOOD).getFirst();

        String message = shop.buy(item, student, bag);

        assertThat(message).isEqualTo("Bought " + item.getName() + " for Tk " + shop.priceOf(item));
        assertThat(student.getMoney()).isEqualTo(5000 - shop.priceOf(item));
        assertThat(bag.has(item)).isTrue();
    }

    @Test
    void withoutEnoughMoneyNothingHappens() {
        student.spend(4995);
        Item item = shop.shelf(Section.GADGETS).getFirst(); // everything there costs more than Tk 5

        assertThat(shop.buy(item, student, bag)).startsWith("You need Tk ");
        assertThat(student.getMoney()).isEqualTo(5);
        assertThat(bag.has(item)).isFalse();
    }

    @Test
    void onlyWhatIsOnTheShelfCanBeBought() {
        Item notOnShelf = Catalog.in(Section.FOOD).stream()
                .filter(item -> !shop.shelf(Section.FOOD).contains(item))
                .findFirst().orElseThrow();

        assertThat(shop.buy(notOnShelf, student, bag)).endsWith("isn't on the shelf right now");
        assertThat(student.getMoney()).isEqualTo(5000);
    }

    @Test
    void aToolOrShirtIsOnlyBoughtOnce() {
        Item shirt = Catalog.find("SHIRT_EMERALD");
        bag.add(shirt);

        // Put it on the shelf by restocking until it shows up
        while (!shop.shelf(Section.GADGETS).contains(shirt)) {
            shop.nextTimeOfDay(false);
        }
        assertThat(shop.buy(shirt, student, bag)).isEqualTo("You already own the Emerald shirt");
    }

    @Test
    void aStudyLampWorksLikeATrait() {
        double night = student.studyPower(ActivityType.SELF_STUDY, TimeSlot.NIGHT);
        double morning = student.studyPower(ActivityType.SELF_STUDY, TimeSlot.MORNING);

        Catalog.find("STUDY_LAMP").bought(student);

        assertThat(student.studyPower(ActivityType.SELF_STUDY, TimeSlot.NIGHT)).isCloseTo(night * 1.15, offset(0.0001));
        // In the morning the lamp does nothing
        assertThat(student.studyPower(ActivityType.SELF_STUDY, TimeSlot.MORNING)).isCloseTo(morning, offset(0.0001));
    }

    @Test
    void headphonesTakeSomeStressAway() {
        Catalog.find("HEADPHONES").bought(student);

        student.change(StatType.STRESS, 10); // Calm Mind (0.8) and headphones (0.85): +6.8, about 7

        assertThat(student.get(StatType.STRESS)).isEqualTo(27);
    }

    @Test
    void foodIsEatenFromTheBagAndThenItIsGone() {
        Item singara = Catalog.find("SINGARA");
        bag.add(singara);
        student.change(StatType.ENERGY, -20);

        assertThat(bag.use(singara, student)).isEqualTo("Singara: +5 energy");
        assertThat(student.get(StatType.ENERGY)).isEqualTo(65);
        assertThat(bag.has(singara)).isFalse();
    }

    @Test
    void aShirtStaysInTheBagAfterWearingIt() {
        Item shirt = Catalog.find("SHIRT_VIOLET");
        bag.add(shirt);

        assertThat(bag.use(shirt, student)).isEqualTo("You put on the Violet shirt");
        assertThat(bag.has(shirt)).isTrue();
    }

    @Test
    void wearingItAgainTakesItOff() {
        Item cap = Catalog.find("CAP_RED");
        bag.add(cap);

        assertThat(bag.use(cap, student)).isEqualTo("You put on the Red cricket cap");
        assertThat(bag.isWorn(cap)).isTrue();
        assertThat(bag.use(cap, student)).isEqualTo("You took off the Red cricket cap");
        assertThat(bag.isWorn(cap)).isFalse();
        assertThat(bag.has(cap)).isTrue();
    }

    @Test
    void aNewCapTakesTheOldCapsPlace() {
        Item red = Catalog.find("CAP_RED");
        Item hat = Catalog.find("BUCKET_HAT");
        bag.add(red);
        bag.add(hat);

        bag.use(red, student);
        bag.use(hat, student);

        assertThat(bag.isWorn(hat)).isTrue();
        assertThat(bag.isWorn(red)).isFalse();
        assertThat(bag.worn()).containsOnlyKeys(Slot.HEAD);
    }

    @Test
    void differentPlacesOnTheBodyAreWornTogether() {
        for (String id : new String[] {"SHIRT_AMBER", "PANTS_JEANS", "CAP_BLUE", "SUNGLASSES", "GAMCHHA", "BACKPACK"}) {
            Item item = Catalog.find(id);
            bag.add(item);
            bag.use(item, student);
        }

        assertThat(bag.worn()).containsOnlyKeys(Slot.values());
    }

    @Test
    void wearingChangesNoStat() {
        Item glasses = Catalog.find("GLASSES");
        bag.add(glasses);
        double power = student.studyPower(ActivityType.SELF_STUDY, TimeSlot.MORNING);

        bag.use(glasses, student);

        assertThat(student.studyPower(ActivityType.SELF_STUDY, TimeSlot.MORNING)).isEqualTo(power);
        assertThat(student.get(StatType.STRESS)).isEqualTo(20);
    }

    @Test
    void aToolCanNotBeUsedByHand() {
        Item lamp = Catalog.find("STUDY_LAMP");
        bag.add(lamp);

        assertThat(bag.use(lamp, student)).isEqualTo("Study lamp works by itself: you don't need to use it");
        assertThat(bag.has(lamp)).isTrue();
    }

    @Test
    void anUnknownItemIsTheBrowsersMistake() {
        assertThatThrownBy(() -> Catalog.find("GOLD_BAR")).isInstanceOf(IllegalArgumentException.class);
    }

    @Test
    void everyItemHasItsOwnId() {
        assertThat(Catalog.ALL.stream().map(Item::getId)).doesNotHaveDuplicates();
    }
}
