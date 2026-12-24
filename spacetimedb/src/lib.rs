use spacetimedb::{ReducerContext, Table};

#[spacetimedb::table(accessor = player_profile, public)]
pub struct PlayerProfile {
    #[primary_key]
    pub identity: spacetimedb::Identity,
    pub display_name: String,
    pub xp: u64,
    pub level: u32,
}

#[spacetimedb::table(accessor = station_progress, public)]
pub struct StationProgress {
    #[primary_key]
    #[auto_inc]
    pub id: u64,
    pub identity: spacetimedb::Identity,
    pub station: u8,
    pub completed: bool,
    pub correct_answers: u32,
    pub answered: u32,
}

#[spacetimedb::table(accessor = player_presence, public)]
pub struct PlayerPresence {
    #[primary_key]
    pub identity: spacetimedb::Identity,
    pub x: f32,
    pub y: f32,
    pub z: f32,
    pub online: bool,
}

#[spacetimedb::reducer(init)]
pub fn init(ctx: &ReducerContext) {
    ctx.db.player_profile().insert(PlayerProfile {
        identity: ctx.sender(), display_name: "Penjelajah".into(), xp: 0, level: 1,
    });
}

#[spacetimedb::reducer]
pub fn set_display_name(ctx: &ReducerContext, display_name: String) -> Result<(), String> {
    let Some(mut profile) = ctx.db.player_profile().identity().find(ctx.sender()) else {
        return Err("Profil pemain belum ditemukan".into());
    };
    profile.display_name = display_name.chars().take(32).collect();
    ctx.db.player_profile().identity().update(profile);
    Ok(())
}

#[spacetimedb::reducer]
pub fn record_quiz(ctx: &ReducerContext, station: u8, correct: bool) -> Result<(), String> {
    if station >= 3 { return Err("Pos belajar tidak dikenal".into()); }
    ctx.db.station_progress().insert(StationProgress {
        id: 0, identity: ctx.sender(), station, completed: correct,
        correct_answers: u32::from(correct), answered: 1,
    });
    if correct {
        if let Some(mut profile) = ctx.db.player_profile().identity().find(ctx.sender()) {
            profile.xp = profile.xp.saturating_add(40);
            while profile.xp >= u64::from(profile.level) * 100 {
                profile.xp -= u64::from(profile.level) * 100;
                profile.level += 1;
            }
            ctx.db.player_profile().identity().update(profile);
        }
    }
    Ok(())
}
