import '../../../core/config/flutter_flow/flutter_flow_theme.dart';
import '../../../core/config/flutter_flow/flutter_flow_util.dart';
import 'package:flutter/material.dart';
import 'blanktesting_model.dart';
export 'blanktesting_model.dart';

class BlanktestingWidget extends StatefulWidget {
  const BlanktestingWidget({super.key});

  @override
  State<BlanktestingWidget> createState() => _BlanktestingWidgetState();
}

class _BlanktestingWidgetState extends State<BlanktestingWidget> {
  late BlanktestingModel _model;

  final scaffoldKey = GlobalKey<ScaffoldState>();

  @override
  void initState() {
    super.initState();
    _model = createModel(context, () => BlanktestingModel());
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
            "Blank Testing",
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
                  "Blank Testing Screen",
                  style: FlutterFlowTheme.of(context).headlineMedium.override(
                        fontFamily: "Poppins",
                        letterSpacing: 0.0,
                      ),
                ),
                Text(
                  "This is a blank testing placeholder widget.",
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