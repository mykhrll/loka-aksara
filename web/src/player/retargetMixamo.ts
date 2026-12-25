import * as THREE from 'three';

const bones: Record<string, string> = {
  Hips: 'pelvis', Spine: 'spine_01', Spine1: 'spine_02', Spine2: 'spine_03',
  Neck: 'neck_01', Head: 'Head',
  LeftShoulder: 'clavicle_l', LeftArm: 'upperarm_l', LeftForeArm: 'lowerarm_l', LeftHand: 'hand_l',
  RightShoulder: 'clavicle_r', RightArm: 'upperarm_r', RightForeArm: 'lowerarm_r', RightHand: 'hand_r',
  LeftUpLeg: 'thigh_l', LeftLeg: 'calf_l', LeftFoot: 'foot_l', LeftToeBase: 'ball_l',
  RightUpLeg: 'thigh_r', RightLeg: 'calf_r', RightFoot: 'foot_r', RightToeBase: 'ball_r',
};

/** Retargets Mixamo bone-name paths to the matching Quaternius skeleton nodes. */
export function retargetMixamoClip(source: THREE.AnimationClip, name = source.name): THREE.AnimationClip {
  const tracks = source.tracks.flatMap((track) => {
    const dot = track.name.lastIndexOf('.');
    if (dot < 1) return [];
    const parts = track.name.slice(0, dot).split('|');
    const sourceBone = parts.at(-1)?.replace(/^mixamorig:?/, '');
    const targetBone = sourceBone && bones[sourceBone];
    if (!targetBone) return [];
    const path = track.name.slice(0, dot).replace(parts.at(-1)!, targetBone) + track.name.slice(dot);
    const copy = track.clone();
    copy.name = path;
    return [copy];
  });
  return new THREE.AnimationClip(name, source.duration, tracks);
}
