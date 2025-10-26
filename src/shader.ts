export const vshader=`
void main(){
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
}
`
export const fshader=`
void main(){
gl_FragColor=vec4(144.0,4.0,1.0,0.7);
}
`

export const fshader1=`
uniform float r;
uniform float g;
uniform float b;
void main(){
gl_FragColor=vec4(r,g,b,1);
}
`

//fshader vec4 is a type to create a vector4 which have 4 properties the first 3 symbolizes RGB and the last one is for transperency 
