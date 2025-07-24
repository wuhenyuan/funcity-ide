// The EMITTER_COUNT is set by the ParticleEngineCompute's `addEmitter` method
// #define EMITTER_COUNT 1

// Common uniforms
uniform vec2 uTime;

// Compute textures are added by GPUComputationRenderer
// uniform sampler2D tSpawn;

// Control uniforms
// uniform float[ EMITTER_COUNT ] uSpawnRate;
// uniform float[ EMITTER_COUNT ] uBurstRate;
// uniform float[ EMITTER_COUNT ] uMaxAge;
uniform vec4[ EMITTER_COUNT ] uSpawnValue; //发射器的生成信息，包括生成速率、爆发速率、最大生命周期和粒子数量
uniform bool[ EMITTER_COUNT ] uEmitterActive; //发射器是否激活

/*
    This uniform array contains the index ranges for
    all emitters.
    Say you have two emitters, with 10 particles each,
    the value will be:

    [
        vec2( 0, 9 ),
        vec2( 10, 19 )
    ]
*/
uniform vec2[ EMITTER_COUNT ] uEmitterIndexRange; //每个发射器的粒子索引范围，用于确定某个粒子属于哪个发射器。
// uniform vec2[ EMITTER_COUNT ] uActivationWindow;


/**
* 检查一个粒子是否处于某个发射器的粒子索引范围内
* emitterIndexRange 是发射器的粒子范围。
* particleIndex 是当前粒子的索引。
* 如果 particleIndex 在 emitterIndexRange 范围内，返回 true，否则返回 false。
 */
bool withinEmitterRange( vec2 emitterIndexRange, float particleIndex ) {
    float indexInclusiveStart = emitterIndexRange.x;
    float indexInclusiveEnd = emitterIndexRange.y;

    return (
        particleIndex >= indexInclusiveStart &&
        particleIndex <= indexInclusiveEnd
    );
}

bool withinActivationWindow( vec2 window, float index ) {
    float start = window.x;
    float end = window.y;

    if( start < end ) {
        return ( index >= start ) && ( index < end );
    }
    else if( start > end ) {
        return ( ( index >= start ) || ( index < end ) );
    }
}

/**
 * 计算每个发射器的生成窗口，基于 spawnRate（生成率）和 burstRate（爆发率）来确定粒子何时生成。
 */
vec2 getSpawnWindow( vec4 spawnValue, vec2 emitterIndexRange, float totalParticleCount ) {
    float deltaTime = uTime.x;
    float runTime = uTime.y;
    float spawnRate = spawnValue.x;
    float burstRate = spawnValue.y;
    // float maxAge = spawnValue.z;
    float emitterParticleCount = spawnValue.w;

    float start = floor( spawnRate * runTime ) * burstRate;
    start = mod( start, emitterParticleCount );

    float particlesPerTick = floor( spawnRate * deltaTime );
    // float particlesPerTick = 0.0;

    float end = ( start + burstRate + particlesPerTick );
    end = mod( end, emitterParticleCount );

    return vec2(
        mod( emitterIndexRange.x + start, totalParticleCount ),
        mod( emitterIndexRange.x + end, totalParticleCount )
    );
    // return spawnWindow;

    // return vec2( start, end );
}

void main() {
    // Unpack time uniform
    float deltaTime = uTime.x;
    float runTime = uTime.y;
    float totalParticleCount = resolution.x * resolution.y; 

    // Calculate the uv coords for this particle.
    vec2 uv = gl_FragCoord.xy / resolution.xy;


    // Read values from the spawn texture
    vec4 spawnTextureValue = texture2D( tSpawn, uv );
    float age = spawnTextureValue.x;  
    float maxAge = spawnTextureValue.y;
    float alive = spawnTextureValue.z;
    float particleIndex = spawnTextureValue.w;

    // Loop through all emitters...
    for( int i = 0; i < EMITTER_COUNT; ++i ) {
        vec4 spawnValue = uSpawnValue[ i ];
        vec2 emitterIndexRange = uEmitterIndexRange[ i ];

        bool isWithinEmitterRange = withinEmitterRange( emitterIndexRange, particleIndex );

        bool emitterActive = uEmitterActive[ i ];
        vec2 spawnWindow = getSpawnWindow(
            spawnValue,
            emitterIndexRange,
            totalParticleCount
        );

        // If the current particleIndex does not fall within this emitter range,
        // continue on with the loop.
        if( isWithinEmitterRange == false || emitterActive == false ) {
            continue;
        }

        bool withinWindow = withinActivationWindow( spawnWindow, particleIndex );


        // TODO:
        // Continue moving the activationWindow calculation into this shader.
        // vec2 w = getWindow( i, emitterIndexRange.y - emitterIndexRange.x );

        // TODO:
        // There's an issue with particles running over each other, removing the alive
        // check seems to fix it. But! Are there any issues with this?
        // - Yes, there's an issue with mesh renderer. It causes particles to show up at the end
        //   of their lifecycle as if they're being reborn, BUT they're at their old position.
        //   Is this an issue with the order the GPUComputationRenderer is rendering the textures?
        //
        // if( alive == 0.0 && withinActivationWindow( uActivationWindow[ i ], particleIndex ) ) {

        if( withinWindow ) {
            alive = 1.0;
            age = 0.0;
        }
        else if( alive == 1.0 && age < maxAge ) {
            age += deltaTime;
        }
        else if( alive == 1.0 && age >= maxAge ) {
            alive = 0.0;
            age = 0.0;
            // maxAge = spawnValue.z;
        }
    
    }

    gl_FragColor = vec4( age, maxAge, alive, particleIndex );
}
