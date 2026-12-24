pub mod player; pub mod quest; pub mod quiz; pub mod state;
use wasm_bindgen::prelude::*; use state::GameCoreState;
#[wasm_bindgen] pub struct GameCore { state:GameCoreState }
#[wasm_bindgen] impl GameCore {
#[wasm_bindgen(constructor)] pub fn new()->Self{Self{state:GameCoreState::default()}}
pub fn reset_game(&mut self){self.state=GameCoreState::default()}
pub fn export_save_json(&self)->Result<String,JsValue>{serde_json::to_string(&self.state).map_err(|e|JsValue::from_str(&e.to_string()))}
pub fn import_save_json(&mut self,json:&str)->Result<(),JsValue>{self.state=serde_json::from_str(json).map_err(|e|JsValue::from_str(&e.to_string()))?;Ok(())}
pub fn complete_rest_heal(&mut self){self.state.player.heal()}
pub fn answer(&mut self,station:usize,index:usize,choice:usize)->Result<String,JsValue>{let (correct,explanation)=quiz::validate(station,index,choice).ok_or_else(||JsValue::from_str("Soal tidak ditemukan"))?; self.state.quests.answer(station,correct); if correct{self.state.player.gain_xp(40);}else{self.state.player.damage(8);} Ok(format!("{}|{}|{}",correct,explanation,self.export_save_json()?))}
pub fn state_json(&self)->Result<String,JsValue>{self.export_save_json()}
}
impl Default for GameCore{fn default()->Self{Self::new()}}
#[cfg(test)] mod tests{use super::*;#[test]fn xp_levels_and_overflow(){let mut p=player::Player::default();assert_eq!(p.gain_xp(350),2);assert_eq!(p.level,3);assert_eq!(p.xp,50);assert_eq!(p.max_hp,140)}#[test]fn damage_and_heal_bounds(){let mut p=player::Player::default();p.damage(500);assert_eq!(p.hp,0);p.heal();assert_eq!(p.hp,100)}#[test]fn quiz_answers_validate(){assert!(quiz::validate(0,0,0).unwrap().0);assert!(!quiz::validate(0,0,2).unwrap().0)}#[test]fn quests_progress_and_finish(){let mut q=quest::Quests::default();for i in 0..3{q.answer(i,true)}assert_eq!(q.done(),3)}#[test]fn json_round_trip(){let s=state::GameCoreState::default();let j=serde_json::to_string(&s).unwrap();let d:state::GameCoreState=serde_json::from_str(&j).unwrap();assert_eq!(d.player.level,1);assert_eq!(d.quests.done(),0)}}
