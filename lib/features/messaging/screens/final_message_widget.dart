import '../widgets/message_widget.dart';
import '../widgets/messagebubble_widget.dart';
import '../../quest/widgets/pending_quest_widget.dart';
import '../../../core/config/flutter_flow/flutter_flow_theme.dart';
import '../../../core/config/flutter_flow/flutter_flow_util.dart';
import 'package:sticky_headers/sticky_headers.dart';
import 'package:flutter/material.dart';
import 'final_message_model.dart';
export 'final_message_model.dart';

class FinalMessageWidget extends StatefulWidget {
  const FinalMessageWidget({super.key});

  @override
  State<FinalMessageWidget> createState() => _FinalMessageWidgetState();
}

class _FinalMessageWidgetState extends State<FinalMessageWidget> {
  late FinalMessageModel _model;

  final scaffoldKey = GlobalKey<ScaffoldState>();

  @override
  void initState() {
    super.initState();
    _model = createModel(context, () => FinalMessageModel());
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
        backgroundColor: const Color(0xFFFFFBE5),
        body: Column(
          mainAxisSize: MainAxisSize.max,
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            Column(
              mainAxisSize: MainAxisSize.max,
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Padding(
                  padding: const EdgeInsetsDirectional.fromSTEB(
                      10.0, 60.0, 10.0, 20.0),
                  child: Row(
                    mainAxisSize: MainAxisSize.max,
                    children: [
                      Padding(
                        padding: const EdgeInsetsDirectional.fromSTEB(
                            0.0, 0.0, 10.0, 0.0),
                        child: Icon(
                          Icons.chevron_left_outlined,
                          color: FlutterFlowTheme.of(context).primaryText,
                          size: 24.0,
                        ),
                      ),
                      Container(
                        width: 40.0,
                        height: 40.0,
                        clipBehavior: Clip.antiAlias,
                        decoration: const BoxDecoration(
                          shape: BoxShape.circle,
                        ),
                        child: Image.network(
                          'https://picsum.photos/seed/55/600',
                          fit: BoxFit.cover,
                        ),
                      ),
                      Padding(
                        padding: const EdgeInsetsDirectional.fromSTEB(
                            10.0, 0.0, 0.0, 0.0),
                        child: Column(
                          mainAxisSize: MainAxisSize.max,
                          children: [
                            Text(
                              'John Paul Sapasap',
                              style: FlutterFlowTheme.of(context)
                                  .bodyMedium
                                  .override(
                                    fontFamily: 'Poppins',
                                    letterSpacing: 0.0,
                                    fontWeight: FontWeight.w600,
                                  ),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
            Expanded(
              child: SizedBox(
                width: 395.0,
                child: Stack(
                  alignment: const AlignmentDirectional(0.0, 1.0),
                  children: [
                    ListView(
                      padding: EdgeInsets.zero,
                      reverse: true,
                      scrollDirection: Axis.vertical,
                      children: [
                        StickyHeader(
                          overlapHeaders: false,
                          header: wrapWithModel(
                            model: _model.pendingQuestModel,
                            updateCallback: () => setState(() {}),
                            child: const PendingQuestWidget(),
                          ),
                          content: ListView(
                            padding: EdgeInsets.zero,
                            shrinkWrap: true,
                            scrollDirection: Axis.vertical,
                            children: [
                              Container(
                                height: 172.0,
                                decoration: const BoxDecoration(),
                                child: Padding(
                                  padding: const EdgeInsetsDirectional.fromSTEB(
                                      20.0, 10.0, 20.0, 0.0),
                                  child: wrapWithModel(
                                    model: _model.messagebubbleModel1,
                                    updateCallback: () => setState(() {}),
                                    child: const MessagebubbleWidget(
                                      blueBubble: false,
                                      showDelivered: false,
                                      showTail: false,
                                    ),
                                  ),
                                ),
                              ),
                              Container(
                                height: 172.0,
                                decoration: const BoxDecoration(),
                                child: Padding(
                                  padding: const EdgeInsetsDirectional.fromSTEB(
                                      20.0, 10.0, 20.0, 0.0),
                                  child: wrapWithModel(
                                    model: _model.messagebubbleModel2,
                                    updateCallback: () => setState(() {}),
                                    child: const MessagebubbleWidget(
                                      blueBubble: false,
                                      showDelivered: false,
                                      showTail: false,
                                    ),
                                  ),
                                ),
                              ),
                              Container(
                                height: 172.0,
                                decoration: const BoxDecoration(),
                                child: Padding(
                                  padding: const EdgeInsetsDirectional.fromSTEB(
                                      20.0, 10.0, 20.0, 0.0),
                                  child: wrapWithModel(
                                    model: _model.messagebubbleModel3,
                                    updateCallback: () => setState(() {}),
                                    child: const MessagebubbleWidget(
                                      blueBubble: false,
                                      showDelivered: false,
                                      showTail: false,
                                    ),
                                  ),
                                ),
                              ),
                              Container(
                                height: 172.0,
                                decoration: const BoxDecoration(),
                                child: Padding(
                                  padding: const EdgeInsetsDirectional.fromSTEB(
                                      20.0, 10.0, 20.0, 0.0),
                                  child: wrapWithModel(
                                    model: _model.messagebubbleModel4,
                                    updateCallback: () => setState(() {}),
                                    child: const MessagebubbleWidget(
                                      blueBubble: false,
                                      showDelivered: false,
                                      showTail: false,
                                    ),
                                  ),
                                ),
                              ),
                              Container(
                                height: 172.0,
                                decoration: const BoxDecoration(),
                                child: Padding(
                                  padding: const EdgeInsetsDirectional.fromSTEB(
                                      20.0, 10.0, 20.0, 0.0),
                                  child: wrapWithModel(
                                    model: _model.messagebubbleModel5,
                                    updateCallback: () => setState(() {}),
                                    child: const MessagebubbleWidget(
                                      blueBubble: false,
                                      showDelivered: false,
                                      showTail: false,
                                    ),
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                    Align(
                      alignment: const AlignmentDirectional(0.0, 0.0),
                      child: Column(
                        mainAxisSize: MainAxisSize.max,
                        mainAxisAlignment: MainAxisAlignment.end,
                        children: [
                          wrapWithModel(
                            model: _model.messageModel,
                            updateCallback: () => setState(() {}),
                            child: const MessageWidget(),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}


