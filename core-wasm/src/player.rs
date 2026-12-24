use serde::{Deserialize, Serialize};
#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Player { pub hp:u32, pub max_hp:u32, pub xp:u32, pub level:u32, pub focus:u32 }
impl Default for Player { fn default()->Self { Self{hp:100,max_hp:100,xp:0,level:1,focus:100} } }
impl Player { pub fn gain_xp(&mut self, amount:u32)->u32 { self.xp=self.xp.saturating_add(amount); let mut gained=0; loop { let need=self.level.saturating_mul(100); if self.xp<need {break} self.xp-=need; self.level+=1; self.max_hp+=20; self.hp=self.max_hp; gained+=1; } gained } pub fn damage(&mut self,n:u32){self.hp=self.hp.saturating_sub(n)} pub fn heal(&mut self){self.hp=self.max_hp;self.focus=100} }
