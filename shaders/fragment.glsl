void main() {
    gl_FragColor = vec4(abs(sin(gl_FragCoord.x * 0.01)), 0.5, 1.0, 1.0);
}
