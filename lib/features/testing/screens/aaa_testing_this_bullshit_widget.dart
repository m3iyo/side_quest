import '../../../core/config/flutter_flow/flutter_flow_theme.dart';
import '../../../core/config/flutter_flow/flutter_flow_util.dart';
import 'package:flutter/material.dart';
import 'aaa_testing_this_bullshit_model.dart';
export 'aaa_testing_this_bullshit_model.dart';

class AAATestingThisBullshitWidget extends StatefulWidget {
  const AAATestingThisBullshitWidget({super.key});

  @override
  State<AAATestingThisBullshitWidget> createState() => _AAATestingThisBullshitWidgetState();
}

class _AAATestingThisBullshitWidgetState extends State<AAATestingThisBullshitWidget> {
  late AAATestingThisBullshitModel _model;

  final scaffoldKey = GlobalKey<ScaffoldState>();

  @override
  void initState() {
    super.initState();
    _model = createModel(context, () => AAATestingThisBullshitModel());
  }

  @override
  void dispose() {
    _model.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: () => _model.unfocusNode.canRequestFocus
          ? FocusScope.of(context).requestFocus(_model.unfocusNode)
          : FocusScope.of(context).unfocus(),
      child: Scaffold(
        key: scaffoldKey,
        backgroundColor: FlutterFlowTheme.of(context).primaryBackground,
        appBar: AppBar(
          backgroundColor: FlutterFlowTheme.of(context).primary,
          automaticallyImplyLeading: false,
          title: Text(
            "Testing Screen",
            style: FlutterFlowTheme.of(context).headlineMedium.override(
                  fontFamily: "Poppins",
                  color: Colors.white,
                  fontSize: 22.0,
                  letterSpacing: 0.0,
                ),
          ),
          centerTitle: false,
          elevation: 2.0,
        ),
        body: SafeArea(
          top: true,
          child: Center(
            child: Column(
              mainAxisSize: MainAxisSize.max,
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Text(
                  "Testing Screen Placeholder",
                  style: FlutterFlowTheme.of(context).headlineMedium.override(
                        fontFamily: "Poppins",
                        letterSpacing: 0.0,
                      ),
                ),
                Text(
                  "This is a placeholder widget for testing purposes.",
                  style: FlutterFlowTheme.of(context).bodyMedium.override(
                        fontFamily: "Poppins",
                        letterSpacing: 0.0,
                      ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
} 