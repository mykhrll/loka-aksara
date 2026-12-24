use serde::{Deserialize, Serialize};
#[derive(Clone, Debug, Serialize, Deserialize, Default)] pub struct Quest { pub completed:bool, pub correct:u32, pub answered:u32 }
#[derive(Clone, Debug, Serialize, Deserialize)] pub struct Quests { pub stations:Vec<Quest> }
impl Default for Quests {fn default()->Self{Self{stations:vec![Quest::default();3]}}}
impl Quests {pub fn answer(&mut self,station:usize,correct:bool){if let Some(q)=self.stations.get_mut(station){q.answered+=1;if correct{q.correct+=1;q.completed=true}}} pub fn done(&self)->usize{self.stations.iter().filter(|q|q.completed).count()} }
