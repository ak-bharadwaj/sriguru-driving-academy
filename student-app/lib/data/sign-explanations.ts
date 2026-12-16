export interface SignExplanation {
  meaning: string
  action: string
  steps: string[]
}

const EXACT_SIGN_MAP: Array<[string[], SignExplanation]> = [
  [
    ['stop', 'stop (before 2001)'],
    {
      meaning: 'You must bring your vehicle to a complete halt behind the white stop line before entering the junction.',
      action: 'Come to a full stop, look both ways, and proceed only when traffic is completely clear.',
      steps: ['Brake smoothly well before the white stop line.', 'Come to a complete standstill (0 km/h).', 'Check right and left carefully before moving forward.'],
    },
  ],
  [
    ['give way', 'give way (before 2001)'],
    {
      meaning: 'Traffic on the main road or inside the roundabout ahead has the legal right-of-way over you.',
      action: 'Slow down on approach, look right for oncoming vehicles, and stop if needed until the path is clear.',
      steps: ['Reduce speed cleanly ahead of the dotted Give-Way line.', 'Yield to all vehicles already on the major road or circle.', 'Enter smoothly only when a safe gap opens.'],
    },
  ],
  [
    ['give way to buses (exiting the bus bay)'],
    {
      meaning: 'City buses pulling out from a bus bay or bus stop have priority to rejoin traffic ahead of you.',
      action: 'Check the bus indicator, slow down safely, and let the bus pull back into the lane.',
      steps: ['Watch for right turn signals on stationary buses.', 'Ease off the accelerator to leave a safe gap.', 'Avoid overtaking a bus while it is pulling out.'],
    },
  ],
  [
    ['no entry'],
    {
      meaning: 'Road ahead is strictly closed to vehicles entering from your direction (often the exit end of a one-way street).',
      action: 'Do not enter this road — choose an alternate permitted street to avoid head-on collisions.',
      steps: ['Stop before passing the No Entry sign.', 'Take an allowed turn onto a parallel two-way road.', 'Never reverse down a one-way street.'],
    },
  ],
  [
    ['priority for oncoming vehicles'],
    {
      meaning: 'The carriageway ahead narrows to a single lane; vehicles coming toward you have legal right-of-way.',
      action: 'Wait on your left side until oncoming traffic passes cleanly through the narrow stretch.',
      steps: ['Slow down before entering the narrow bottleneck.', 'Give clear passage to approaching traffic first.', 'Drive through only once the lane is completely free.'],
    },
  ],
  [
    ['one-way traffic'],
    {
      meaning: 'All traffic along this road flows strictly in a single marked direction; no oncoming traffic is permitted.',
      action: 'Proceed only along the arrow direction and never turn around to drive against the flow.',
      steps: ['Follow the arrow direction shown on the sign.', 'Watch left and right when overtaking parked vehicles.', 'Never reverse against one-way flow.'],
    },
  ],
  [
    ['no vehicles in both directions'],
    {
      meaning: 'This street or zone is closed to all motorized and non-motorized vehicles from either direction.',
      action: 'Do not drive or ride into this road segment (usually pedestrianized or under repair).',
      steps: ['Stop prior to the closed stretch.', 'Reroute around the restricted zone.', 'Watch for pedestrians using the roadway.'],
    },
  ],
  [
    ['overtaking prohibited', 'no overtaking'],
    {
      meaning: 'Visibility ahead is limited (curves, crests, bridges, or busy zones), making passing another vehicle dangerous.',
      action: 'Stay patiently in your lane behind the vehicle ahead until restrictions clear.',
      steps: ['Keep a safe 2-second following gap behind the lead vehicle.', 'Do not cross the solid centerline.', 'Wait for a clear straight section with overtaking permitted.'],
    },
  ],
  [
    ['u-turn prohibited', 'no u-turn'],
    {
      meaning: 'Making a 180-degree turnaround at this intersection or median cut is illegal due to fast traffic or tight space.',
      action: 'Continue straight ahead until a designated U-turn bay or roundabout.',
      steps: ['Keep moving forward in your proper lane.', 'Look ahead for an official U-Turn Ahead sign or roundabout.', 'Never cut across busy oncoming lanes here.'],
    },
  ],
  [
    ['left turn prohibited', 'no left turn'],
    {
      meaning: 'Turning left into the intersecting street is not allowed (often because it is a one-way road).',
      action: 'Continue straight ahead or use the next permitted junction.',
      steps: ['Do not enter the left turn pocket here.', 'Stay in the straight-through lane.', 'Follow directional signs to reach your turn safely.'],
    },
  ],
  [
    ['right turn prohibited', 'no right turn'],
    {
      meaning: 'Turning right at this junction is forbidden to keep through traffic moving smoothly or avoid a one-way exit.',
      action: 'Proceed straight ahead or take a designated U-turn loop farther down.',
      steps: ['Keep left or stay in the straight lane past the junction.', 'Watch for traffic merging cleanly ahead.', 'Use the next permitted junction or roundabout.'],
    },
  ],
  [
    ['right turn & and u-turn prohibited', 'right turn and u-turn prohibited'],
    {
      meaning: 'Both turning right across traffic and performing a U-turn are strictly banned at this crossing.',
      action: 'Continue straight through the junction and turn around farther ahead where safe.',
      steps: ['Remain in your forward lane.', 'Signal well ahead if shifting lanes after the junction.', 'Never stop abruptly to attempt an illegal turn.'],
    },
  ],
  [
    ['horns prohibited', 'no horns'],
    {
      meaning: 'Silence zone — typically near hospitals, schools, courts, or wildlife corridors.',
      action: 'Do not honk your horn unless preventing an immediate unavoidable crash.',
      steps: ['Drive smoothly and anticipate pedestrians early.', 'Use gentle headlight flashes at night instead of your horn.', 'Keep speed moderate so sudden braking is unnecessary.'],
    },
  ],
  [
    ['no parking'],
    {
      meaning: 'Leaving a parked/unattended vehicle along this curb obstructs traffic flow or emergency access.',
      action: 'You may briefly drop off/pick up passengers without leaving the car, or park in a marked parking bay.',
      steps: ['Check for official Parking P bays nearby.', 'Keep hazard lights on only during a brief legal passenger stop.', 'Never leave the vehicle unattended in a No Parking zone.'],
    },
  ],
  [
    ['no stopping', 'no standing', 'no standing or stopping', "supplementary road sign ''no stopping no standing''"],
    {
      meaning: 'Clearway zone where even halting briefly to drop passengers or wait causes major congestion or danger.',
      action: 'Keep moving steadily and never pull over or stop in this stretch.',
      steps: ['Maintain steady lane speed past the restricted curb.', 'Plan pickups or drop-offs well outside this zone.', 'Never stop beside yellow box markings or bridges.'],
    },
  ],
  [
    ['parking not allowed on footpath', 'parking not allowed on half of footpath'],
    {
      meaning: 'Footpaths belong exclusively to pedestrians — mounting wheels onto the pavement damages curbs and blocks walkers.',
      action: 'Park cleanly on the carriageway bay only where permitted, leaving the full sidewalk clear.',
      steps: ['Keep all four tires off the raised footpath.', 'Leave unobstructed walking space for pedestrians and wheelchairs.', 'Look for designated street-side parking slots.'],
    },
  ],
  [
    ['maximum speed limit', 'speed limit'],
    {
      meaning: 'Sets the highest legal speed allowed on this road stretch under normal dry weather conditions.',
      action: 'Keep your speedometer at or safely below the number shown on the red circle.',
      steps: ['Check your speedometer immediately upon passing the sign.', 'Drive even slower in rain, fog, school zones, or heavy traffic.', 'Never accelerate past the limit when overtaking.'],
    },
  ],
  [
    ['minimum speed limit'],
    {
      meaning: 'On fast expressways or tunnels, driving slower than the number inside the blue circle disrupts traffic flow.',
      action: 'Maintain at least this minimum speed when conditions are clear, or exit the highway.',
      steps: ['Build steady cruising speed before merging.', 'Slow-moving tractors/two-wheelers should stay off expressway main lanes.', 'Keep left if traveling close to the minimum speed.'],
    },
  ],
  [
    ['restriction ends'],
    {
      meaning: 'Marks the end of an earlier temporary speed limit, no-overtaking zone, or prohibition stretch.',
      action: 'Normal national highway/road rules for this class of road now apply again.',
      steps: ['Check mirrors before returning to normal cruising speed.', 'Verify general road speed limits before overtaking.', 'Remain alert for changing road surface conditions.'],
    },
  ],
  [
    ['stop for police check'],
    {
      meaning: 'Police checkpoint or barrier inspection ahead — all vehicles must stop for officer direction.',
      action: 'Slow down early, pull smoothly up to the barrier, and wait for the officer’s signal.',
      steps: ['Reduce speed smoothly well before the barricades.', 'Turn on interior light at night if asked.', 'Keep your licence, RC, insurance, and PUC ready.'],
    },
  ],
  [
    ['compulsory keep left', 'keep left'],
    {
      meaning: 'An island, median, or traffic divider sits immediately ahead — you must keep to the left side of it.',
      action: 'Stay cleanly in the left lane and pass on the left edge of the central divider.',
      steps: ['Follow the downward-left white arrow cleanly.', 'Never cut around the right side into opposing traffic.', 'Watch for pedestrians stepping off the median.'],
    },
  ],
  [
    ['compulsory keep right'],
    {
      meaning: 'Roadworks or median channeling ahead requires passing strictly to the right side of the obstacle.',
      action: 'Signal smoothly, check your right mirror, and pass on the right of the divider.',
      steps: ['Check right wing mirror and blind spot early.', 'Pass to the right side smoothly.', 'Merge back left once past the obstruction.'],
    },
  ],
  [
    ['compulsory ahead', 'ahead only', 'mandatory direction'],
    {
      meaning: 'Traffic in this lane or junction must continue straight forward only — left and right turns are not permitted.',
      action: 'Proceed straight across the junction without turning.',
      steps: ['Switch out of this lane early if you need to turn.', 'Stay alert for cross traffic when crossing.', 'Do not stop unnecessarily inside the intersection.'],
    },
  ],
  [
    ['compulsory turn left', 'turn left', 'compulsory turn left (in advance of a junction)', 'turn left ahead'],
    {
      meaning: 'All vehicles approaching this point must turn left at the junction (straight or right travel is barred).',
      action: 'Signal left early, hold the left lane, and steer smoothly into the left road.',
      steps: ['Switch on left turn indicator 30 meters ahead.', 'Check left mirror for two-wheelers and cyclists.', 'Slow down and complete a tight, controlled left turn.'],
    },
  ],
  [
    ['compulsory turn right', 'turn right', 'compulsory turn right (in advance of a junction)', 'turn right ahead'],
    {
      meaning: 'All vehicles must turn right at the junction ahead; straight or left movement is not allowed.',
      action: 'Signal right, position toward the right side of your lane, and turn safely.',
      steps: ['Activate your right indicator well before the turn.', 'Check right mirror and oncoming lanes before crossing.', 'Complete the turn into the left lane of the new street.'],
    },
  ],
  [
    ['compulsory ahead or turn left', 'ahead or turn left'],
    {
      meaning: 'Only straight-ahead travel or a left turn is permitted here; turning right is prohibited.',
      action: 'Either continue straight or signal left to take the left street.',
      steps: ['Avoid holding up straight traffic if turning left.', 'Check left blind spot for cyclists before turning.', 'Never turn right across traffic here.'],
    },
  ],
  [
    ['compulsory ahead or turn right', 'ahead or turn right'],
    {
      meaning: 'Only straight-ahead movement or a right turn is allowed here; turning left is barred.',
      action: 'Proceed straight through or signal right and wait for a clear gap.',
      steps: ['Signal right early if turning.', 'Give way to oncoming vehicles before crossing their lane.', 'Do not turn left into restricted exits.'],
    },
  ],
  [
    ['pass either side'],
    {
      meaning: 'Traffic island or refuge ahead divides traffic — vehicles traveling in the same direction may pass left or right.',
      action: 'Pick your intended exit lane smoothly without sudden lane weaving.',
      steps: ['Stay steady in whichever lane matches your upcoming turn.', 'Keep clear of the island kerb.', 'Never weave back and forth at the last second.'],
    },
  ],
  [
    ['roundabout', 'mini roundabout'],
    {
      meaning: 'Circular junction ahead where Indian traffic circulates clockwise and vehicles already inside have priority.',
      action: 'Slow down on approach, look right to yield, enter clockwise, and signal left before your exit.',
      steps: ['Brake smoothly well before the Give-Way line.', 'Yield to clockwise vehicles coming from your right.', 'Indicate left after passing the exit prior to yours.'],
    },
  ],
  [
    ['compulsory sound horn', 'sound horn'],
    {
      meaning: 'Blind curve, narrow tunnel entrance, or mountain bend ahead where oncoming drivers cannot see you yet.',
      action: 'Give a short warning horn blast and stay strictly on your left edge.',
      steps: ['Sound a crisp horn before entering the blind bend.', 'Hold the extreme left edge of the lane.', 'Keep speed low enough to stop within half your visible road.'],
    },
  ],
  [
    ['left curve', 'left curve (before 2001)'],
    {
      meaning: 'Road ahead curves sharply to the left — high speed could cause your car to drift wide into oncoming traffic.',
      action: 'Brake in a straight line BEFORE reaching the curve, stay left, and accelerate gently past the apex.',
      steps: ['Ease off gas and brake before steering.', 'Keep close to the left white shoulder line.', 'Look far through the exit of the bend.'],
    },
  ],
  [
    ['right curve', 'right curve (before 2001)'],
    {
      meaning: 'Road bends to the right ahead with reduced forward sight distance.',
      action: 'Slow down before entry and steer smoothly without cutting across the center line.',
      steps: ['Reduce speed prior to entering the bend.', 'Hold your own lane — do not apex-cut into oncoming traffic.', 'Check mirrors as the road straightens out.'],
    },
  ],
  [
    ['left hairpin bend', 'left hairpin bend (before 2001)', 'right hairpin bend', 'right hairpin bend (before 2001)'],
    {
      meaning: 'Extreme nearly-180° mountain switchback bend ahead on steep terrain.',
      action: 'Shift down to a low gear (1st or 2nd) before the turn, sound a brief horn, and watch for wider trucks.',
      steps: ['Drop speed early and shift to 2nd or 1st gear.', 'Keep wide enough so oncoming buses/trucks can clear.', 'Never overtake inside a hairpin bend.'],
    },
  ],
  [
    ['left reverse bend', 'right reverse bend', 'series of bends', '270 degree loop'],
    {
      meaning: 'Double S-curve or winding sequence of consecutive bends lies immediately ahead.',
      action: 'Slow down for the entire stretch and keep both hands balanced at 9 & 3 on the steering wheel.',
      steps: ['Reduce speed before the first curve.', 'Stay cleanly inside your lane between reversals.', 'Do not accelerate hard until the road straightens completely.'],
    },
  ],
  [
    ['crossroads', 't-junction', 'y-junction', 'y-intersection', 'y-intersection (left)', 'y-intersection (right)', 'side road to right', 'side road to left', 'staggered junction', 'major road ahead', 't-junction major road ahead'],
    {
      meaning: 'Intersecting junction ahead where vehicles may cross, turn out, or join your path unexpectedly.',
      action: 'Slow down, scan both left and right approaches, and cover the brake ready to yield.',
      steps: ['Ease off accelerator approaching the intersection.', 'Look right, left, and right again for emerging vehicles.', 'Yield if joining a major road ahead.'],
    },
  ],
  [
    ['merging traffic ahead from right', 'merging traffic ahead from left'],
    {
      meaning: 'A slip road or joining lane feeds fast traffic into your side ahead — conflict zone for lane mergers.',
      action: 'Adjust speed slightly or move safely clear so merging vehicles can slot in smoothly.',
      steps: ['Scan your side mirror and the joining ramp early.', 'Leave a courteous gap or safely change lane if clear.', 'Stay alert for sudden merges without indicators.'],
    },
  ],
  [
    ['pedestrian crossing', 'foot over bridge', 'pedestrian subway'],
    {
      meaning: 'Marked pedestrian crossing zone ahead where foot traffic frequently steps onto the roadway.',
      action: 'Slow down, scan both curbs, and come to a full stop if any pedestrian is waiting or crossing.',
      steps: ['Reduce speed approaching the white zebra stripes.', 'Stop cleanly behind the stop line if anyone is crossing.', 'Never overtake a vehicle that has stopped at a crossing.'],
    },
  ],
  [
    ['school', 'school ahead'],
    {
      meaning: 'School zone ahead — children often cross unpredictably and school buses stop frequently.',
      action: 'Drop speed sharply (typically ≤25 km/h), stay extra alert around parked buses, and be ready to stop.',
      steps: ['Slow down well below highway speed immediately.', 'Watch under and around stopped buses for children.', 'Cover your brake through the entire school stretch.'],
    },
  ],
  [
    ['steep ascent'],
    {
      meaning: 'Steep uphill climb ahead (~10%–15% gradient) requiring strong torque and careful clutch control.',
      action: 'Shift down early into 2nd or 1st gear before the incline to prevent losing power or stalling.',
      steps: ['Downshift prior to hitting the steep slope.', 'Keep extra distance behind trucks in case they roll back.', 'Use handbrake + clutch bite point if stopping uphill.'],
    },
  ],
  [
    ['steep descent'],
    {
      meaning: 'Long or steep downhill gradient ahead where continuous braking can overheat your brake pads.',
      action: 'Select a low gear (2nd/3rd) for engine braking before descending instead of riding the foot brake.',
      steps: ['Shift into 2nd or 3rd gear at the top of the slope.', 'Tap brakes gently intermittently rather than dragging them.', 'Never coast downhill in Neutral with clutch pressed.'],
    },
  ],
  [
    ['narrow bridge ahead', 'narrow bridge', 'road narrows ahead', 'road narrows', 'reduced carriageway left lane(s) reduced', 'reduced carriageway right lane(s) reduced'],
    {
      meaning: 'Road carriageway constricts ahead (bridge, culvert, or lane drop) leaving less side clearance.',
      action: 'Slow down, merge cleanly early if a lane ends, and avoid passing two-wheelers or trucks in the pinch point.',
      steps: ['Check mirrors and merge calmly before the lane narrows.', 'Do not overtake near narrow bridge parapets.', 'Yield to oncoming traffic if the bridge is single-track.'],
    },
  ],
  [
    ['speed breaker', 'bumpy road', 'dip', 'dangerous dip', 'rumble strip'],
    {
      meaning: 'Raised speed hump, road dip, or transverse rumble strips ahead to calm traffic speed.',
      action: 'Slow down smoothly BEFORE touching the hump or dip so suspension doesn’t bottom out.',
      steps: ['Brake smoothly well ahead of the speed breaker.', 'Release the brake just before crossing so front suspension rebounds cleanly.', 'Creep over tall humps at 1st/2nd gear (~10 km/h).'],
    },
  ],
  [
    ['unguarded railway crossing', 'unguarded railway crossing (50 - 100 metres ahead)', 'unguarded railway crossing (200 metres ahead)'],
    {
      meaning: 'Rail track crossing ahead with NO gates or barrier — approaching trains cannot stop for road traffic.',
      action: 'Stop before the track, roll down window/check both directions for trains, and cross swiftly without shifting gears.',
      steps: ['Come to a full stop 5+ meters before the rail line.', 'Look & listen carefully in both directions along the track.', 'Cross smoothly in 1st gear — never stall or shift on tracks.'],
    },
  ],
  [
    ['guarded railway crossing', 'guarded railway crossing (50-100 metres ahead)', 'guarded railway crossing (200 metres ahead)'],
    {
      meaning: 'Rail crossing ahead equipped with staffed gates/barriers and warning bells.',
      action: 'Slow down, obey lowered gates or red flashing signals, and wait patiently behind the stop line.',
      steps: ['Never weave under or around closing barriers.', 'Wait for gates to open fully and bells to stop.', 'Stay in your own lane — do not crowd opposite oncoming lanes.'],
    },
  ],
  [
    ['slippery road', 'slippery road because of ice', 'loose gravel', 'rough road', 'soft verges'],
    {
      meaning: 'Low-grip surface ahead (oil, wet mud, loose stones, or soft shoulders) increasing skid and braking distances.',
      action: 'Ease off gas smoothly, double your following distance, and avoid harsh steering or sudden braking.',
      steps: ['Reduce speed cleanly before entering the surface.', 'Steer gently and brake early in a straight line.', 'Keep wheels off soft grassy road verges.'],
    },
  ],
  [
    ['traffic signals'],
    {
      meaning: 'Signalized intersection ahead — prepare to follow red/amber/green light phases.',
      action: 'Look ahead for the current signal light and brake early enough if amber turns red.',
      steps: ['Ease off accelerator approaching the junction.', 'Stop cleanly behind the stop line on Red or Amber.', 'Look right & left even on Green before moving.'],
    },
  ],
  [
    ['cattle crossing', 'cattle crossing (before 2001)', 'wild animals'],
    {
      meaning: 'Livestock or wildlife frequently wander across this highway stretch without warning.',
      action: 'Lower speed and scan verges carefully; avoid loud honking that can startle animals into your path.',
      steps: ['Slow down and keep extra forward vision.', 'Do not use high-beam glare or aggressive honking near animals.', 'Stop calmly and let herds clear the road completely.'],
    },
  ],
  [
    ['people at work', 'roadwork'],
    {
      meaning: 'Active road construction/maintenance crew working on or beside the carriageway ahead.',
      action: 'Obey temporary speed limits, watch for worker hand flags, and stay inside cone-marked lanes.',
      steps: ['Reduce speed immediately entering the work zone.', 'Expect sudden stops, uneven asphalt, and moving equipment.', 'Keep generous side clearance around road workers.'],
    },
  ],
  [
    ['falling rocks'],
    {
      meaning: 'Steep hillside rockface beside the road — fallen boulders or landslides may block lanes suddenly.',
      action: 'Stay alert for rocks lying on the tarmac and avoid stopping right under unstable cliff edges.',
      steps: ['Scan the road ahead continuously around blind bends.', 'Never park beneath unstable mountain cuts.', 'Report large debris obstructions to highway patrol.'],
    },
  ],
  [
    ['hospital', 'first aid post'],
    {
      meaning: 'Medical emergency center or hospital ahead — ambulances enter/exit rapidly and silence is required.',
      action: 'Drive quietly without honking, yield immediately to ambulances with sirens, and watch hospital gates.',
      steps: ['Observe strict silence (no unnecessary horn blasts).', 'Slow down near hospital driveway entrances.', 'Pull left promptly to give clear way to ambulances.'],
    },
  ],
  [
    ['filling station (fuel pump)', 'electric vehicle charging station'],
    {
      meaning: 'Fuel station or EV charging plaza located along this highway stretch or nearby exit.',
      action: 'Signal early before turning off into the forecourt lane so following traffic isn’t surprised.',
      steps: ['Indicate left well before leaving the main road.', 'Watch for vehicles pulling out back onto traffic.', 'Switch off engine completely before refueling.'],
    },
  ],
  [
    ['parking', 'car parking', 'scooter and motorcycle parking', 'taxi parking', 'auto rickshaw parking', 'cycle parking'],
    {
      meaning: 'Designated off-road or marked bay where parking is legally authorized for the pictured vehicle type.',
      action: 'Signal cleanly, park within painted bay lines, engage handbrake, and lock vehicle.',
      steps: ['Check whether the sign limits parking to specific vehicles.', 'Ensure wheels sit squarely inside marked bay stripes.', 'Engage parking brake and check traffic before opening doors.'],
    },
  ],
  [
    ['expressway ahead', 'entry ramp for expressway', 'exit ramp for expressway', 'end of expressway'],
    {
      meaning: 'Marks access-controlled high-speed expressway entry, exit slip road, or transition back to ordinary highways.',
      action: 'Match highway traffic speed smoothly when entering, and slow down only AFTER entering the deceleration exit ramp.',
      steps: ['Check lane speed rules (slow-moving vehicles prohibited).', 'Signal well ahead of exit ramps.', 'Reduce speed smoothly once clear on the exit slip road.'],
    },
  ],
  [
    ['toll road ahead', 'etc lane guide'],
    {
      meaning: 'Upcoming highway toll plaza ahead with electronic FASTag (ETC) lanes.',
      action: 'Slow early, choose your correct FASTag / vehicle lane well before dividers, and keep 20 km/h through barriers.',
      steps: ['Select the proper lane 300m before the plaza.', 'Keep safe spacing behind the vehicle at the boom barrier.', 'Never stop or reverse across toll divider cones.'],
    },
  ],
]

const LOOKUP = new Map<string, SignExplanation>()
for (const [keys, exp] of EXACT_SIGN_MAP) {
  for (const k of keys) LOOKUP.set(k.toLowerCase().trim(), exp)
}

function buildSmartFallback(name: string, category: string): SignExplanation {
  const clean = name.replace(/\s*\(before 2001\)\s*/i, '').replace(/''/g, '"').trim()
  const lower = clean.toLowerCase()
  const catLower = category.toLowerCase()

  if (lower.includes('prohibited') || lower.startsWith('no ')) {
    const subject = clean.replace(/prohibited/i, '').replace(/^no\s+/i, '').trim()
    return {
      meaning: `${subject || clean} movement or access is legally prohibited along this road segment for safety and traffic flow.`,
      action: `Follow this restriction strictly — avoid ${subject.toLowerCase() || 'this maneuver'} here to prevent hazards and traffic fines.`,
      steps: [`Check for permitted alternative routes or zones.`, `Keep clear of restricted lane or curb markings.`, `Obey police and traffic cameras in this stretch.`],
    }
  }

  if (lower.includes('limit')) {
    return {
      meaning: `Enforces the maximum legal ${clean.toLowerCase()} permitted on bridges, tunnels, or restricted roads ahead.`,
      action: `Verify your vehicle dimensions or weight does not exceed the printed figure before proceeding.`,
      steps: [`Compare your vehicle height/width/weight against the posted limit.`, `Divert early if your loaded vehicle exceeds the limit.`, `Proceed carefully with full clearance.`],
    }
  }

  if (lower.includes('compulsory')) {
    return {
      meaning: `Mandatory instruction requiring every vehicle in this lane to follow the exact path or action (${clean}).`,
      action: `Follow the blue mandatory sign direction immediately without deviating.`,
      steps: [`Position your vehicle cleanly in the designated lane.`, `Use turn indicators if the mandatory path shifts direction.`, `Watch cyclists and pedestrians sharing space.`],
    }
  }

  if (lower.includes('chevron') || lower.includes('hazard marker')) {
    return {
      meaning: 'Sharp change of alignment or fixed roadside obstruction (bridge pier/divider) ahead.',
      action: 'Slow down smoothly and steer carefully along the arrow direction clear of the barrier.',
      steps: [`Drop speed early as you see reflective chevron plates.`, `Steer away from object hazard stripes toward the clear lane.`, `Watch edge lines closely at night or in fog.`],
    }
  }

  if (lower.includes('stand') || lower.includes('station') || lower.includes('stop') || lower.includes('bus')) {
    return {
      meaning: `Marks a dedicated ${clean.toLowerCase()} hub where public transport vehicles and passengers frequently stop.`,
      action: 'Slow down, avoid blocking pick-up bays, and watch for passengers stepping onto the road.',
      steps: [`Keep the bay entrance completely unobstructed.`, `Watch for pedestrians crossing around stopped buses/autos.`, `Use extra caution when overtaking stopped transit vehicles.`],
    }
  }

  if (catLower.includes('warning') || catLower.includes('caution')) {
    return {
      meaning: `Alerts drivers early to ${clean.toLowerCase()} ahead along the carriageway.`,
      action: `Ease off the accelerator, scan well down the road, and prepare to slow down or steer clear smoothly.`,
      steps: [`Reduce speed gradually before reaching the hazard.`, `Keep both hands steady on the steering wheel.`, `Watch for sudden stops by vehicles ahead.`],
    }
  }

  if (catLower.includes('inform') || catLower.includes('facility')) {
    return {
      meaning: `Informs travelers of upcoming ${clean.toLowerCase()} along this highway route or roadside service area.`,
      action: `Plan your lane exit early with indicators if you intend to pull in.`,
      steps: [`Signal clearly before turning off the carriageway.`, `Check mirrors for faster vehicles behind you.`, `Rejoin traffic carefully when leaving.`],
    }
  }

  return {
    meaning: `Official Indian RTO regulatory instruction: ${clean}.`,
    action: `Follow this traffic instruction promptly and adjust speed and lane position safely.`,
    steps: [`Observe surrounding traffic and mirrors.`, `Adjust speed and lane smoothly.`, `Keep clear of pedestrians and vulnerable road users.`],
  }
}

export function getSignExplanation(
  name: string,
  category: string,
  existingMeaning?: string,
  existingRule?: string,
): SignExplanation {
  const key = name.toLowerCase().replace(/\s+/g, ' ').trim()
  const exact = LOOKUP.get(key)
  if (exact) return exact

  // Also try matching without parenthetical suffixes
  const stripped = key.replace(/\s*\([^)]*\)\s*/g, '').trim()
  const exactStripped = LOOKUP.get(stripped)
  if (exactStripped) return exactStripped

  const isPlaceholderMeaning = !existingMeaning || existingMeaning.startsWith('This sign indicates:')
  const isPlaceholderRule = !existingRule || existingRule.startsWith('You must follow the rule for:')
  if (!isPlaceholderMeaning && !isPlaceholderRule && existingMeaning && existingRule) {
    return {
      meaning: existingMeaning,
      action: existingRule,
      steps: [existingRule],
    }
  }

  return buildSmartFallback(name, category)
}
