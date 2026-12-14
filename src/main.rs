use std::io::{self, Write};
use std::time::{SystemTime, UNIX_EPOCH};

#[derive(Clone)]
struct Question {
    prompt: &'static str,
    options: [&'static str; 4],
    answer: usize,
}

const SETS: [&str; 6] = [
    "Set 1 – Precast Basics",
    "Set 2 – Construction Knowledge",
    "Set 3 – Smart Construction Challenge",
    "Set 4 – Precast Products & Applications",
    "Set 5 – Quality & Production",
    "Set 6 – Site Safety & Planning",
];

const QUESTIONS: [Question; 42] = [
    Question { prompt: "What does the word precast mean?", options: ["Concrete cast at the construction site", "Concrete cast before reaching the construction site", "Concrete mixed with plastic", "Concrete without cement"], answer: 1 },
    Question { prompt: "What are the main ingredients of concrete?", options: ["Cement, sand, aggregates and water", "Wood, sand and water", "Cement and plastic", "Soil and water"], answer: 0 },
    Question { prompt: "Which is a major advantage of precast construction?", options: ["More construction waste", "Longer construction time", "Faster construction", "More labour requirement"], answer: 2 },
    Question { prompt: "Can precast concrete panels be used for boundary walls?", options: ["No", "Yes", "Only indoors", "Only underwater"], answer: 1 },
    Question { prompt: "Where are precast products generally manufactured?", options: ["In a factory or casting yard", "Only on roads", "Inside offices", "Underwater"], answer: 0 },
    Question { prompt: "If a concrete member is under tension, how does steel reinforcement help?", options: ["It makes the concrete softer", "It improves the member's resistance to tension", "It changes the concrete colour", "It replaces the cement"], answer: 1 },
    Question { prompt: "A project needs many identical wall panels and less work at the site. Why might precast suit it?", options: ["Panels can be produced repeatedly in moulds, then installed at the site", "Every panel must be shaped by hand at the site", "Precast removes the need for foundations", "Precast panels do not need to be transported"], answer: 0 },

    Question { prompt: "What is the full form of RCC?", options: ["Ready Concrete Construction", "Reinforced Cement Concrete", "Rapid Cement Compound", "Reinforced Concrete Coating"], answer: 1 },
    Question { prompt: "Which material is commonly used to reinforce RCC?", options: ["Glass", "Wood", "Steel", "Plastic"], answer: 2 },
    Question { prompt: "What is the purpose of curing concrete?", options: ["To help concrete gain strength", "To change its colour", "To make it lighter", "To remove cement"], answer: 0 },
    Question { prompt: "Which of these can be made using precast concrete?", options: ["Boundary walls", "Sheds", "Toilet blocks", "All of the above"], answer: 3 },
    Question { prompt: "What is a mould used for in precast manufacturing?", options: ["To transport concrete", "To give concrete its required shape", "To paint concrete", "To break concrete"], answer: 1 },
    Question { prompt: "What does M20 indicate in concrete?", options: ["A concrete grade", "A type of cement bag", "A machine model", "A wall design"], answer: 0 },
    Question { prompt: "A new precast unit has many small voids on its surface after the mould is removed. Which production step should be reviewed first?", options: ["Concrete compaction during casting", "The paint colour", "The delivery route", "The office lighting"], answer: 0 },

    Question { prompt: "Which construction method can help reduce on-site construction time?", options: ["Traditional brickwork only", "Precast construction", "Manual stone cutting", "Unplanned construction"], answer: 1 },
    Question { prompt: "What is one benefit of manufacturing precast products in a controlled yard?", options: ["Better control over production quality", "More weather interruptions", "No need for supervision", "No need for curing"], answer: 0 },
    Question { prompt: "Which of these is important for good-quality concrete?", options: ["Proper mix proportions", "Proper compaction", "Proper curing", "All of the above"], answer: 3 },
    Question { prompt: "What is a boundary wall mainly used for?", options: ["Cooking food", "Protecting and enclosing a property", "Storing water", "Generating electricity"], answer: 1 },
    Question { prompt: "Which of these can help make construction more time-efficient?", options: ["Delaying material supply", "Repeatedly changing designs", "Using ready-manufactured precast components", "Avoiding planning"], answer: 2 },
    Question { prompt: "What is the main purpose of a concrete vibrator?", options: ["To remove air voids and compact concrete", "To dry concrete instantly", "To paint the surface", "To cut reinforcement"], answer: 0 },
    Question { prompt: "A boundary wall must meet a budget, last well, and be installed on schedule. What is the best way to compare proposals?", options: ["Choose only the lowest initial price", "Compare quality, total cost, and installation time against the project needs", "Choose only the tallest wall", "Ignore the installation schedule"], answer: 1 },

    Question { prompt: "Which item is commonly manufactured using precast concrete?", options: ["RCC manhole cover", "Paper bag", "Mobile phone", "Wool blanket"], answer: 0 },
    Question { prompt: "What is a common precast solution for carrying storm water?", options: ["Concrete drainage channel", "Timber shelf", "Glass panel", "Plastic chair"], answer: 0 },
    Question { prompt: "What is a main use of a precast boundary wall panel?", options: ["Enclosing a property", "Heating a room", "Filtering drinking water", "Supporting a mobile phone"], answer: 0 },
    Question { prompt: "When are precast components usually installed at the project site?", options: ["After they are cast and ready for delivery", "Before they are designed", "While still being mixed", "Before the mould is made"], answer: 0 },
    Question { prompt: "Which component can be precast for use in a building?", options: ["Stair flight", "Paper carton", "Fabric roll", "Plastic bottle"], answer: 0 },
    Question { prompt: "A site needs a prefabricated sanitation facility delivered ready to place. Which product fits best?", options: ["Precast toilet block", "Loose sand pile", "Glass window", "Wooden shelf"], answer: 0 },
    Question { prompt: "A drainage route needs to carry water and provide an inspection point. Which precast combination best fits?", options: ["Drainage channel or pipe with an inspection chamber and cover", "Boundary panel with a roof tile", "Stair flight with a window frame", "Wall panel with a door handle"], answer: 0 },

    Question { prompt: "What helps a precast yard produce consistent components?", options: ["Controlled production procedures", "Changing ingredients at random", "Skipping measurements", "Using unclean moulds"], answer: 0 },
    Question { prompt: "Which method is commonly used to compact fresh concrete in a precast mould?", options: ["Vibration", "Painting", "Freezing", "Sanding"], answer: 0 },
    Question { prompt: "What should a concrete mix design set out?", options: ["The proportions of the mix materials", "The colour of the mould only", "The crane route", "The delivery driver's schedule"], answer: 0 },
    Question { prompt: "Why is concrete kept moist during curing?", options: ["To support proper strength development", "To make it set instantly", "To remove the aggregates", "To soften the reinforcement"], answer: 0 },
    Question { prompt: "What does a mould control during precast production?", options: ["The shape and dimensions of the component", "The weather outside", "The truck speed", "The colour of the crane"], answer: 0 },
    Question { prompt: "When should a precast component be checked against its requirements?", options: ["During production and before dispatch", "Only after the project is finished", "Never, if it looks smooth", "Only when it rains"], answer: 0 },
    Question { prompt: "A reinforced precast member cracks under load even though its outside dimensions are correct. Which check is most relevant?", options: ["Check reinforcement size and position against the approved design", "Check only the surface colour", "Check the truck's fuel level", "Check the mould's paint brand"], answer: 0 },

    Question { prompt: "What should be confirmed before lifting a precast unit?", options: ["The lift plan, unit weight, and lifting points", "The paint colour", "The lunch schedule", "The office furniture layout"], answer: 0 },
    Question { prompt: "Who should operate lifting equipment on site?", options: ["A trained and authorized operator", "Any available visitor", "The newest person on site", "No one; the load should be pushed"], answer: 0 },
    Question { prompt: "What helps protect people during a precast lift?", options: ["Keep people clear of the suspended load", "Stand under the load to guide it", "Walk beneath the crane boom", "Remove the warning barriers"], answer: 0 },
    Question { prompt: "Why coordinate delivery timing with installation planning?", options: ["To have components ready when the site can receive them", "To leave components blocking the access road", "To avoid checking the delivery", "To send the wrong components first"], answer: 0 },
    Question { prompt: "What should be checked before installing a precast wall panel?", options: ["That its foundation and support points are ready", "That the lawn has been watered", "That the component is repainted", "That the crane is moved away"], answer: 0 },
    Question { prompt: "Why follow the approved connection details when joining precast units?", options: ["To assemble the units as designed", "To make each joint different", "To avoid using the drawings", "To reduce the panel dimensions"], answer: 0 },
    Question { prompt: "Panels arrive before the foundation and crew are ready. What is the safest next step?", options: ["Store them in a planned safe area and schedule lifting after site readiness is confirmed", "Lift them onto an unfinished foundation", "Leave them across the site access road", "Ask workers to stand beneath the suspended panels"], answer: 0 },
];

fn read_answer() -> io::Result<String> {
    let mut input = String::new();
    io::stdin().read_line(&mut input)?;
    Ok(input.trim().to_ascii_lowercase())
}

fn random_next(state: &mut u64) -> u64 {
    *state ^= *state << 13;
    *state ^= *state >> 7;
    *state ^= *state << 17;
    *state
}

fn shuffle<T>(items: &mut [T], state: &mut u64) {
    for i in (1..items.len()).rev() {
        let j = (random_next(state) % (i as u64 + 1)) as usize;
        items.swap(i, j);
    }
}

fn main() -> io::Result<()> {
    println!("\n=== PRECAST CHAMPION ===");
    println!("6 random sets • 7 questions • 5 correct earns a celebration");
    print!("Enter your name: ");
    io::stdout().flush()?;
    let name = read_answer()?;
    let player = if name.is_empty() { "Player" } else { name.as_str() };
    let seed = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap_or_default()
        .as_nanos() as u64 ^ (std::process::id() as u64).wrapping_mul(0x9E37_79B9);
    let set_index = (seed % SETS.len() as u64) as usize;
    println!("\nGood luck, {player}! Your random set: {}\n", SETS[set_index]);

    let mut random_state = seed ^ 0xA076_1D64_78BD_642F;
    let mut questions: Vec<(Question, &str)> = QUESTIONS[set_index * 7..(set_index + 1) * 7]
        .iter()
        .cloned()
        .enumerate()
        .map(|(index, question)| {
            let difficulty = if index < 5 { "EASY" } else if index == 5 { "MEDIUM" } else { "HARD" };
            (question, difficulty)
        })
        .collect();
    shuffle(&mut questions, &mut random_state);
    for (question, _) in &mut questions {
        let correct_option = question.options[question.answer];
        shuffle(&mut question.options, &mut random_state);
        question.answer = question.options.iter().position(|option| *option == correct_option).unwrap();
    }

    let mut score = 0;
    for (local_index, (question, difficulty)) in questions.iter().enumerate() {
        println!("{}. [{}] {}", local_index + 1, difficulty, question.prompt);
        for (i, option) in question.options.iter().enumerate() {
            println!("  {}. {option}", (b'A' + i as u8) as char);
        }
        let choice = loop {
            print!("Your answer (A-D): ");
            io::stdout().flush()?;
            match read_answer()?.as_str() {
                "a" => break 0,
                "b" => break 1,
                "c" => break 2,
                "d" => break 3,
                _ => println!("Please enter A, B, C or D."),
            }
        };
        if choice == question.answer {
            score += 1;
            println!("Correct!\n");
        } else {
            println!("Not quite. Correct answer: {}. {}\n", (b'A' + question.answer as u8) as char, question.options[question.answer]);
        }
    }

    let faces = ["😭", "😞", "😟", "😕", "🙂", "😄", "🤩", "🥳"];
    println!("=== SET COMPLETE ===\n{player}, your score is {score}/7 {}", faces[score]);
    if score >= 5 {
        println!("🎉🎊  Great work — you’re a precast champion!  🎊🎉");
    } else {
        println!("Play another set and keep building your knowledge.");
    }
    Ok(())
}
