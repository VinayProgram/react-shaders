export const fragmentShader=`
uniform float parameter;
uniform sampler2D texture1;
varying vec2 uvu;
void main(){
vec4 pixel = gl_FragCoord;
vec4 t1 = texture(texture1,uvu);
vec4 aligns=vec4(t1.r,t1.g,t1.b,t1.a);
gl_FragColor=aligns;
}
`
export const vertexShader=`
varying vec2 uvu;
void main(){
    uvu=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
}
`