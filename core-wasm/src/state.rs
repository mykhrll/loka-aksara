use serde::{Deserialize,Serialize}; use crate::{player::Player,quest::Quests};
#[derive(Clone,Debug,Serialize,Deserialize,Default)] pub struct GameCoreState{pub player:Player,pub quests:Quests,pub checkpoint:[f32;3]}
