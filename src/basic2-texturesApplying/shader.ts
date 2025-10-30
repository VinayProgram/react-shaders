export const fragmentShader=`
uniform float parameter;
uniform sampler2D texture1;
uniform sampler2D texture2;
varying vec2 uvu;
void main(){
vec4 pixel = gl_FragCoord;
vec4 t1 = texture(texture1,uvu);
vec4 t2 = texture(texture2,uvu);
vec4 aligns=vec4(t1.r,t1.g,t1.b,t1.a);
vec4 aligns2=vec4(t2.r,t1.g,t2.b,t2.a);
gl_FragColor=aligns+aligns2;
}
`
export const vertexShader=`
varying vec2 uvu;
void main(){
    uvu=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
}
`