export const vshader=`
void main(){
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
}
`

//gl_Position is the fixed viarable name that tells us that how many point are travesed and what is there current position 
//projection matriz and modelView matrix tells us where are we know and at what position the camera is renering how the view is appearing on the screen and how the color should render
//we alwayas take vector 4 to multiply a vector by a matrix 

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
//uniforms are used to take the input from the js parameters 
//glFragColor is the fixed viarable to say which color do you want to give it to pixel
