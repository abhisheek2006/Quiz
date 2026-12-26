use std::io::{self, Write};
use std::time::{SystemTime, UNIX_EPOCH};

#[derive(Clone)]
struct Question {
    prompt: &'static str,
    options: [&'static str; 4],
    answer: usize,
}

const SETS: [&str; 3] = ["Set 1", "Set 2", "Set 3"];

const QUESTIONS: [Question; 15] = [
    Question { prompt: "What is precast?", options: ["Ready-made concrete", "Wooden structure", "Plastic product", "Glass product"], answer: 0 },
    Question { prompt: "Where are precast products made?", options: ["River", "Factory", "Forest", "Road"], answer: 1 },
    Question { prompt: "What is concrete made of?", options: ["Wood and water", "Plastic and sand", "Cement, sand, stone and water", "Soil and oil"], answer: 2 },
    Question { prompt: "What is a precast boundary wall made of?", options: ["Wood", "Bamboo", "Glass", "Concrete panels and columns"], answer: 3 },
    Question { prompt: "What is a major benefit of precast?", options: ["Saves time", "Takes more time", "Needs no cement", "Needs no workers"], answer: 0 },
    Question { prompt: "What marks a property's boundary?", options: ["Roof", "Boundary wall", "Floor", "Ceiling"], answer: 1 },
    Question { prompt: "What reinforces RCC concrete?", options: ["Paper", "Wood", "Steel", "Cloth"], answer: 2 },
    Question { prompt: "Why is water added to concrete?", options: ["For colour", "For smell", "For decoration", "For reaction with cement"], answer: 3 },
    Question { prompt: "Why is concrete cured?", options: ["To gain strength", "To change colour", "To reduce weight", "To remove cement"], answer: 0 },
    Question { prompt: "What holds precast wall panels?", options: ["Windows", "Columns", "Doors", "Pipes"], answer: 1 },
    Question { prompt: "What is used to make concrete strong?", options: ["Plastic", "Stone chips", "Paper", "Cloth"], answer: 1 },
    Question { prompt: "Which machine is used to mix concrete?", options: ["Crane", "Tractor", "Concrete mixer", "Excavator"], answer: 2 },
    Question { prompt: "Where are precast panels cast?", options: ["Casting yard", "River", "Road", "Garden"], answer: 0 },
    Question { prompt: "Can precast panels have different designs?", options: ["No", "Yes", "Only one design", "Only round designs"], answer: 1 },
    Question { prompt: "What is one advantage of factory production?", options: ["More wastage", "Less control", "Better quality control", "No curing needed"], answer: 2 },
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
    println!("3 random sets • 5 questions • 5 correct earns a celebration");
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
    let mut questions: Vec<Question> = QUESTIONS[set_index * 5..(set_index + 1) * 5].to_vec();
    shuffle(&mut questions, &mut random_state);
    for question in &mut questions {
        let correct_option = question.options[question.answer];
        shuffle(&mut question.options, &mut random_state);
        question.answer = question.options.iter().position(|option| *option == correct_option).unwrap();
    }

    let mut score = 0;
    for (local_index, question) in questions.iter().enumerate() {
        println!("{}. {}", local_index + 1, question.prompt);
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

    let faces = ["😭", "😞", "😟", "🙂", "🤩", "🥳"];
    println!("=== SET COMPLETE ===\n{player}, your score is {score}/5 {}", faces[score]);
    if score >= 5 {
        println!("🎉🎊  Great work — you’re a precast champion!  🎊🎉");
    } else {
        println!("Play another set and keep building your knowledge.");
    }
    Ok(())
}
